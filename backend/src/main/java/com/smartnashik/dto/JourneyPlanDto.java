package com.smartnashik.dto;

import java.util.List;

public record JourneyPlanDto(
    StopDto origin,
    StopDto destination,
    String type,
    Integer totalDurationMin,
    Integer totalFareInr,
    Double totalDistanceKm,
    Integer transfers,
    String dataSource,
    List<JourneyLegDto> legs
) {
    public record JourneyLegDto(
        Long routeId,
        String routeNumber,
        String routeName,
        StopDto boardStop,
        StopDto alightStop,
        Integer stopsCount,
        Integer durationMin,
        Integer fareInr,
        String crowdLevel,
        Integer nextBusEtaMin
    ) {}
}
