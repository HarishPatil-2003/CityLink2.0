package com.smartnashik.dto;

import java.time.Instant;

public record RouteSummaryDto(
    Long id,
    String routeNumber,
    String name,
    StopDto sourceStop,
    StopDto destinationStop,
    Double distanceKm,
    Integer estimatedDurationMin,
    Integer frequencyMin,
    Integer fareInr,
    Integer stopCount,
    Integer averageOccupancyPercent,
    String crowdLevel,
    Integer nextArrivalMin,
    Integer maxDelayMinutes,
    String dataSource,
    Instant lastUpdated
) {}
