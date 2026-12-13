package com.smartnashik.controller;

import com.smartnashik.dto.*;
import com.smartnashik.service.TransitService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Transit", description = "Nashik bus stops, routes, crowd occupancy, ETAs, journey planning, and data freshness")
public class TransitController {

    private final TransitService transitService;

    public TransitController(TransitService transitService) {
        this.transitService = transitService;
    }

    @GetMapping("/stops")
    @Operation(summary = "List or search bus stops")
    public List<StopDto> getStops(
        @RequestParam(required = false) String query,
        @RequestParam(required = false) Boolean majorOnly
    ) {
        return transitService.getStops(query, majorOnly);
    }

    @GetMapping("/routes")
    @Operation(summary = "List or search bus routes by route number, source, destination, or stop")
    public List<RouteSummaryDto> getRoutes(@RequestParam(required = false) String query) {
        return transitService.getRoutes(query);
    }

    @GetMapping("/routes/{routeId}")
    @Operation(summary = "Get full route details including ordered stops and active buses")
    public RouteDetailDto getRouteDetail(@PathVariable Long routeId) {
        return transitService.getRouteDetail(routeId);
    }

    @GetMapping("/buses")
    @Operation(summary = "List active buses with occupancy, crowd level, ETA, and GPS status")
    public List<BusStatusDto> getBuses(@RequestParam(required = false) Long routeId) {
        return transitService.getBuses(routeId);
    }

    @GetMapping("/journey-plan")
    @Operation(summary = "Plan direct or 1-transfer journeys between two stops")
    public List<JourneyPlanDto> planJourney(
        @RequestParam Long originStopId,
        @RequestParam Long destinationStopId
    ) {
        return transitService.planJourney(originStopId, destinationStopId);
    }

    @GetMapping("/system/freshness")
    @Operation(summary = "Get data source mode, live GPS availability, and last sync timestamp")
    public DataFreshnessDto getDataFreshness() {
        return transitService.getDataFreshness();
    }
}
