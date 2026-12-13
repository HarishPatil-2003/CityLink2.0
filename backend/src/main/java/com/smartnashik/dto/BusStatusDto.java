package com.smartnashik.dto;

import java.time.Instant;

public record BusStatusDto(
    Long id,
    String vehicleNumber,
    Long routeId,
    String routeNumber,
    String routeName,
    StopDto currentStop,
    StopDto nextStop,
    Double latitude,
    Double longitude,
    Integer headingDeg,
    Double speedKmh,
    Integer occupancyPercent,
    String crowdLevel,
    Integer etaNextStopMin,
    Integer delayMinutes,
    String status,
    boolean gpsVerified,
    String dataSource,
    Instant lastUpdated
) {}
