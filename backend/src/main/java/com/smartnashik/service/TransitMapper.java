package com.smartnashik.service;

import com.smartnashik.dto.*;
import com.smartnashik.entity.*;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class TransitMapper {

    public StopDto toStopDto(BusStop stop) {
        if (stop == null) return null;
        return new StopDto(
            stop.getId(),
            stop.getCode(),
            stop.getName(),
            stop.getArea(),
            stop.getLatitude(),
            stop.getLongitude(),
            stop.isMajorHub()
        );
    }

    public BusStatusDto toBusStatusDto(Bus bus) {
        return new BusStatusDto(
            bus.getId(),
            bus.getVehicleNumber(),
            bus.getRoute().getId(),
            bus.getRoute().getRouteNumber(),
            bus.getRoute().getName(),
            toStopDto(bus.getCurrentStop()),
            toStopDto(bus.getNextStop()),
            bus.getLatitude(),
            bus.getLongitude(),
            bus.getHeadingDeg(),
            bus.getSpeedKmh(),
            bus.getOccupancyPercent(),
            bus.getCrowdLevel().name(),
            bus.getEtaNextStopMin(),
            bus.getDelayMinutes(),
            bus.getStatus(),
            bus.isGpsVerified(),
            bus.getDataSource(),
            bus.getLastUpdated()
        );
    }

    public RouteSummaryDto toRouteSummaryDto(BusRoute route, List<Bus> routeBuses) {
        int avgOccupancy = routeBuses.isEmpty()
            ? 35
            : (int) Math.round(routeBuses.stream().mapToInt(Bus::getOccupancyPercent).average().orElse(35));
        String crowdLevel = Bus.CrowdLevel.fromOccupancy(avgOccupancy).name();
        Integer nextEta = routeBuses.isEmpty()
            ? route.getFrequencyMin()
            : routeBuses.stream().mapToInt(Bus::getEtaNextStopMin).min().orElse(route.getFrequencyMin());
        Integer maxDelay = routeBuses.isEmpty()
            ? 0
            : routeBuses.stream().mapToInt(Bus::getDelayMinutes).max().orElse(0);

        return new RouteSummaryDto(
            route.getId(),
            route.getRouteNumber(),
            route.getName(),
            toStopDto(route.getSourceStop()),
            toStopDto(route.getDestinationStop()),
            route.getDistanceKm(),
            route.getEstimatedDurationMin(),
            route.getFrequencyMin(),
            route.getFareInr(),
            route.getStops().size(),
            avgOccupancy,
            crowdLevel,
            nextEta,
            maxDelay,
            route.getDataSource(),
            route.getLastUpdated()
        );
    }

    public ServiceAlertDto toAlertDto(ServiceAlert alert) {
        return new ServiceAlertDto(
            alert.getId(),
            alert.getRoute() != null ? alert.getRoute().getId() : null,
            alert.getRoute() != null ? alert.getRoute().getRouteNumber() : null,
            alert.getTitle(),
            alert.getMessage(),
            alert.getSeverity().name(),
            alert.getDelayMinutes(),
            alert.getDataSource(),
            alert.getCreatedAt()
        );
    }
}
