package com.smartnashik.service;

import com.smartnashik.dto.*;
import com.smartnashik.entity.Bus;
import com.smartnashik.entity.BusRoute;
import com.smartnashik.entity.BusStop;
import com.smartnashik.entity.RouteStop;
import com.smartnashik.exception.ResourceNotFoundException;
import com.smartnashik.repository.BusRepository;
import com.smartnashik.repository.BusRouteRepository;
import com.smartnashik.repository.BusStopRepository;
import com.smartnashik.repository.ServiceAlertRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;

@Service
@Transactional(readOnly = true)
public class TransitService {

    private final BusStopRepository stopRepository;
    private final BusRouteRepository routeRepository;
    private final BusRepository busRepository;
    private final ServiceAlertRepository alertRepository;
    private final TransitMapper mapper;
    private final String dataMode;

    public TransitService(
        BusStopRepository stopRepository,
        BusRouteRepository routeRepository,
        BusRepository busRepository,
        ServiceAlertRepository alertRepository,
        TransitMapper mapper,
        @Value("${smartnashik.data-mode:DEMO_SIMULATED}") String dataMode
    ) {
        this.stopRepository = stopRepository;
        this.routeRepository = routeRepository;
        this.busRepository = busRepository;
        this.alertRepository = alertRepository;
        this.mapper = mapper;
        this.dataMode = dataMode;
    }

    public List<StopDto> getStops(String query, Boolean majorOnly) {
        List<BusStop> stops;
        if (query != null && !query.isBlank()) {
            stops = stopRepository.searchStops(query.trim());
        } else if (Boolean.TRUE.equals(majorOnly)) {
            stops = stopRepository.findByMajorHubTrueOrderByNameAsc();
        } else {
            stops = stopRepository.findAll();
        }
        return stops.stream().map(mapper::toStopDto).toList();
    }

    public List<RouteSummaryDto> getRoutes(String query) {
        List<BusRoute> routes = (query != null && !query.isBlank())
            ? routeRepository.searchRoutes(query.trim())
            : routeRepository.findByActiveTrueOrderByRouteNumberAsc();

        return routes.stream()
            .map(route -> mapper.toRouteSummaryDto(route, busRepository.findByRouteIdOrderByEtaNextStopMinAsc(route.getId())))
            .toList();
    }

    public RouteDetailDto getRouteDetail(Long routeId) {
        BusRoute route = routeRepository.findById(routeId)
            .orElseThrow(() -> new ResourceNotFoundException("Route not found: " + routeId));
        List<BusStatusDto> buses = busRepository.findByRouteIdOrderByEtaNextStopMinAsc(routeId)
            .stream().map(mapper::toBusStatusDto).toList();

        List<RouteDetailDto.RouteStopItemDto> stopItems = route.getStops().stream()
            .map(rs -> new RouteDetailDto.RouteStopItemDto(
                rs.getStopSequence(),
                mapper.toStopDto(rs.getStop()),
                rs.getDistanceFromStartKm(),
                rs.getEtaOffsetMin()
            ))
            .toList();

        return new RouteDetailDto(
            route.getId(),
            route.getRouteNumber(),
            route.getName(),
            mapper.toStopDto(route.getSourceStop()),
            mapper.toStopDto(route.getDestinationStop()),
            route.getDistanceKm(),
            route.getEstimatedDurationMin(),
            route.getFrequencyMin(),
            route.getFareInr(),
            route.getDataSource(),
            route.getLastUpdated(),
            stopItems,
            buses
        );
    }

    public List<BusStatusDto> getBuses(Long routeId) {
        List<Bus> buses = (routeId != null)
            ? busRepository.findByRouteIdOrderByEtaNextStopMinAsc(routeId)
            : busRepository.findAllByOrderByRouteIdAscEtaNextStopMinAsc();
        return buses.stream().map(mapper::toBusStatusDto).toList();
    }

    public List<JourneyPlanDto> planJourney(Long originStopId, Long destinationStopId) {
        if (Objects.equals(originStopId, destinationStopId)) {
            throw new IllegalArgumentException("Origin and destination stops must be different.");
        }
        BusStop origin = stopRepository.findById(originStopId)
            .orElseThrow(() -> new ResourceNotFoundException("Origin stop not found: " + originStopId));
        BusStop destination = stopRepository.findById(destinationStopId)
            .orElseThrow(() -> new ResourceNotFoundException("Destination stop not found: " + destinationStopId));

        List<BusRoute> activeRoutes = routeRepository.findByActiveTrueOrderByRouteNumberAsc();
        List<JourneyPlanDto> plans = new ArrayList<>();

        // 1. Direct routes (bidirectional support on corridor)
        for (BusRoute route : activeRoutes) {
            Optional<RouteStop> fromRs = findStopInRoute(route, originStopId);
            Optional<RouteStop> toRs = findStopInRoute(route, destinationStopId);
            if (fromRs.isPresent() && toRs.isPresent()) {
                RouteStop start = fromRs.get();
                RouteStop end = toRs.get();
                int stopsCount = Math.abs(end.getStopSequence() - start.getStopSequence());
                int duration = Math.max(5, Math.abs(end.getEtaOffsetMin() - start.getEtaOffsetMin()));
                double distance = Math.abs(end.getDistanceFromStartKm() - start.getDistanceFromStartKm());
                List<Bus> buses = busRepository.findByRouteIdOrderByEtaNextStopMinAsc(route.getId());
                RouteSummaryDto summary = mapper.toRouteSummaryDto(route, buses);

                JourneyPlanDto.JourneyLegDto leg = new JourneyPlanDto.JourneyLegDto(
                    route.getId(),
                    route.getRouteNumber(),
                    route.getName(),
                    mapper.toStopDto(origin),
                    mapper.toStopDto(destination),
                    stopsCount,
                    duration,
                    route.getFareInr(),
                    summary.crowdLevel(),
                    summary.nextArrivalMin()
                );

                plans.add(new JourneyPlanDto(
                    mapper.toStopDto(origin),
                    mapper.toStopDto(destination),
                    "DIRECT",
                    duration,
                    route.getFareInr(),
                    Math.round(distance * 10.0) / 10.0,
                    0,
                    dataMode,
                    List.of(leg)
                ));
            }
        }

        // 2. One-transfer routes if fewer than 3 direct plans
        if (plans.size() < 3) {
            for (BusRoute r1 : activeRoutes) {
                Optional<RouteStop> r1Origin = findStopInRoute(r1, originStopId);
                if (r1Origin.isEmpty()) continue;

                for (BusRoute r2 : activeRoutes) {
                    if (Objects.equals(r1.getId(), r2.getId())) continue;
                    Optional<RouteStop> r2Dest = findStopInRoute(r2, destinationStopId);
                    if (r2Dest.isEmpty()) continue;

                    Optional<RouteStop> transferOnR1 = r1.getStops().stream()
                        .filter(rs1 -> !Objects.equals(rs1.getStop().getId(), originStopId)
                            && !Objects.equals(rs1.getStop().getId(), destinationStopId)
                            && findStopInRoute(r2, rs1.getStop().getId()).isPresent())
                        .findFirst();

                    if (transferOnR1.isPresent()) {
                        RouteStop hubR1 = transferOnR1.get();
                        RouteStop hubR2 = findStopInRoute(r2, hubR1.getStop().getId()).orElseThrow();
                        StopDto hubDto = mapper.toStopDto(hubR1.getStop());

                        int leg1Dur = Math.max(4, Math.abs(hubR1.getEtaOffsetMin() - r1Origin.get().getEtaOffsetMin()));
                        int leg2Dur = Math.max(4, Math.abs(r2Dest.get().getEtaOffsetMin() - hubR2.getEtaOffsetMin()));
                        int transferWait = 6;

                        RouteSummaryDto s1 = mapper.toRouteSummaryDto(r1, busRepository.findByRouteIdOrderByEtaNextStopMinAsc(r1.getId()));
                        RouteSummaryDto s2 = mapper.toRouteSummaryDto(r2, busRepository.findByRouteIdOrderByEtaNextStopMinAsc(r2.getId()));

                        JourneyPlanDto.JourneyLegDto leg1 = new JourneyPlanDto.JourneyLegDto(
                            r1.getId(), r1.getRouteNumber(), r1.getName(),
                            mapper.toStopDto(origin), hubDto,
                            Math.abs(hubR1.getStopSequence() - r1Origin.get().getStopSequence()),
                            leg1Dur, r1.getFareInr(), s1.crowdLevel(), s1.nextArrivalMin()
                        );
                        JourneyPlanDto.JourneyLegDto leg2 = new JourneyPlanDto.JourneyLegDto(
                            r2.getId(), r2.getRouteNumber(), r2.getName(),
                            hubDto, mapper.toStopDto(destination),
                            Math.abs(r2Dest.get().getStopSequence() - hubR2.getStopSequence()),
                            leg2Dur, r2.getFareInr(), s2.crowdLevel(), s2.nextArrivalMin()
                        );

                        double totalDist = Math.abs(hubR1.getDistanceFromStartKm() - r1Origin.get().getDistanceFromStartKm())
                            + Math.abs(r2Dest.get().getDistanceFromStartKm() - hubR2.getDistanceFromStartKm());

                        plans.add(new JourneyPlanDto(
                            mapper.toStopDto(origin),
                            mapper.toStopDto(destination),
                            "ONE_TRANSFER",
                            leg1Dur + transferWait + leg2Dur,
                            r1.getFareInr() + r2.getFareInr(),
                            Math.round(totalDist * 10.0) / 10.0,
                            1,
                            dataMode,
                            List.of(leg1, leg2)
                        ));
                    }
                }
            }
        }

        plans.sort(Comparator.comparing(JourneyPlanDto::transfers).thenComparing(JourneyPlanDto::totalDurationMin));
        return plans.stream().limit(5).toList();
    }

    public DataFreshnessDto getDataFreshness() {
        List<Bus> buses = busRepository.findAll();
        Instant latestSync = buses.stream()
            .map(Bus::getLastUpdated)
            .max(Instant::compareTo)
            .orElse(Instant.now());

        return new DataFreshnessDto(
            dataMode,
            false,
            "Live Nashik Citilinc GPS feed is not connected. Displaying clearly labelled DEMO_SIMULATED routes, occupancy percentages, and ETAs.",
            latestSync,
            routeRepository.findByActiveTrueOrderByRouteNumberAsc().size(),
            buses.size(),
            alertRepository.findByActiveTrueOrderByCreatedAtDesc().size()
        );
    }

    private Optional<RouteStop> findStopInRoute(BusRoute route, Long stopId) {
        return route.getStops().stream()
            .filter(rs -> Objects.equals(rs.getStop().getId(), stopId))
            .findFirst();
    }
}
