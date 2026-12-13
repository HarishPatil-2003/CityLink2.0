package com.smartnashik.dto;

import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

public record NotificationPreferenceDto(
    @NotBlank String deviceId,
    String fcmToken,
    boolean delayAlertsEnabled,
    boolean crowdAlertsEnabled,
    boolean serviceUpdatesEnabled,
    Instant updatedAt
) {}
