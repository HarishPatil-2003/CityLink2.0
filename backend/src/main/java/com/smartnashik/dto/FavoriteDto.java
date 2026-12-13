package com.smartnashik.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.Instant;

public class FavoriteDto {
    public record Response(
        Long id,
        String deviceId,
        String favoriteType,
        RouteSummaryDto route,
        StopDto stop,
        Instant createdAt
    ) {}

    public record Request(
        @NotBlank String deviceId,
        @NotNull String favoriteType,
        Long routeId,
        Long stopId
    ) {}
}
