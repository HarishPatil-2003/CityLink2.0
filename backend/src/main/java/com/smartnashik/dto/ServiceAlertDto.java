package com.smartnashik.dto;

import java.time.Instant;

public record ServiceAlertDto(
    Long id,
    Long routeId,
    String routeNumber,
    String title,
    String message,
    String severity,
    Integer delayMinutes,
    String dataSource,
    Instant createdAt
) {}
