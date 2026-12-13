package com.smartnashik.dto;

import java.time.Instant;
import java.util.List;

public record RouteDetailDto(
    Long id,
    String routeNumber,
    String name,
    StopDto sourceStop,
    StopDto destinationStop,
    Double distanceKm,
    Integer estimatedDurationMin,
    Integer frequencyMin,
    Integer fareInr,
    String dataSource,
    Instant lastUpdated,
    List<RouteStopItemDto> stops,
    List<BusStatusDto> activeBuses
) {
    public record RouteStopItemDto(
        Integer sequence,
        StopDto stop,
        Double distanceFromStartKm,
        Integer etaOffsetMin
    ) {}
}
