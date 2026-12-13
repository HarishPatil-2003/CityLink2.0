package com.smartnashik.dto;

import java.time.Instant;

public record DataFreshnessDto(
    String dataMode,
    boolean liveGpsConnected,
    String disclaimer,
    Instant lastTelemetrySync,
    long activeRoutesCount,
    long activeBusesCount,
    long activeAlertsCount
) {}
