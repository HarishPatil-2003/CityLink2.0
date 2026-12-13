package com.smartnashik.controller;

import com.smartnashik.dto.FavoriteDto;
import com.smartnashik.dto.NotificationPreferenceDto;
import com.smartnashik.dto.ServiceAlertDto;
import com.smartnashik.service.AlertAndPreferenceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Alerts & Preferences", description = "Service disruption alerts, favorite routes/stops, and FCM notification preferences")
public class AlertAndPreferenceController {

    private final AlertAndPreferenceService service;

    public AlertAndPreferenceController(AlertAndPreferenceService service) {
        this.service = service;
    }

    @GetMapping("/alerts")
    @Operation(summary = "Get active service delay and disruption alerts")
    public List<ServiceAlertDto> getAlerts(@RequestParam(required = false) Long routeId) {
        return service.getActiveAlerts(routeId);
    }

    @GetMapping("/favorites")
    @Operation(summary = "Get saved favorite routes and stops for a device")
    public List<FavoriteDto.Response> getFavorites(@RequestParam String deviceId) {
        return service.getFavorites(deviceId);
    }

    @PostMapping("/favorites")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Save a favorite route or stop")
    public FavoriteDto.Response addFavorite(@Valid @RequestBody FavoriteDto.Request request) {
        return service.addFavorite(request);
    }

    @DeleteMapping("/favorites/{favoriteId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Remove a saved favorite")
    public void removeFavorite(@PathVariable Long favoriteId) {
        service.removeFavorite(favoriteId);
    }

    @GetMapping("/notifications/preferences")
    @Operation(summary = "Get notification preferences for a device")
    public NotificationPreferenceDto getNotificationPreferences(@RequestParam String deviceId) {
        return service.getNotificationPreferences(deviceId);
    }

    @PutMapping("/notifications/preferences")
    @Operation(summary = "Update notification preferences and FCM token for a device")
    public NotificationPreferenceDto saveNotificationPreferences(@Valid @RequestBody NotificationPreferenceDto request) {
        return service.saveNotificationPreferences(request);
    }
}
