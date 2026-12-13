package com.smartnashik.service;

import com.smartnashik.dto.FavoriteDto;
import com.smartnashik.dto.NotificationPreferenceDto;
import com.smartnashik.dto.RouteSummaryDto;
import com.smartnashik.dto.ServiceAlertDto;
import com.smartnashik.entity.*;
import com.smartnashik.exception.ResourceNotFoundException;
import com.smartnashik.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class AlertAndPreferenceService {

    private final ServiceAlertRepository alertRepository;
    private final UserFavoriteRepository favoriteRepository;
    private final NotificationPreferenceRepository preferenceRepository;
    private final BusRouteRepository routeRepository;
    private final BusStopRepository stopRepository;
    private final BusRepository busRepository;
    private final TransitMapper mapper;

    public AlertAndPreferenceService(
        ServiceAlertRepository alertRepository,
        UserFavoriteRepository favoriteRepository,
        NotificationPreferenceRepository preferenceRepository,
        BusRouteRepository routeRepository,
        BusStopRepository stopRepository,
        BusRepository busRepository,
        TransitMapper mapper
    ) {
        this.alertRepository = alertRepository;
        this.favoriteRepository = favoriteRepository;
        this.preferenceRepository = preferenceRepository;
        this.routeRepository = routeRepository;
        this.stopRepository = stopRepository;
        this.busRepository = busRepository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<ServiceAlertDto> getActiveAlerts(Long routeId) {
        List<ServiceAlert> alerts = (routeId != null)
            ? alertRepository.findByRouteIdAndActiveTrueOrderByCreatedAtDesc(routeId)
            : alertRepository.findByActiveTrueOrderByCreatedAtDesc();
        return alerts.stream().map(mapper::toAlertDto).toList();
    }

    @Transactional(readOnly = true)
    public List<FavoriteDto.Response> getFavorites(String deviceId) {
        return favoriteRepository.findByDeviceIdOrderByCreatedAtDesc(deviceId).stream()
            .map(this::toFavoriteResponse)
            .toList();
    }

    @Transactional
    public FavoriteDto.Response addFavorite(FavoriteDto.Request req) {
        UserFavorite.FavoriteType type;
        try {
            type = UserFavorite.FavoriteType.valueOf(req.favoriteType().toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException("favoriteType must be ROUTE or STOP");
        }

        UserFavorite fav = new UserFavorite();
        fav.setDeviceId(req.deviceId());
        fav.setFavoriteType(type);

        if (type == UserFavorite.FavoriteType.ROUTE) {
            if (req.routeId() == null) throw new IllegalArgumentException("routeId is required for ROUTE favorite");
            var existing = favoriteRepository.findByDeviceIdAndFavoriteTypeAndRouteId(req.deviceId(), type, req.routeId());
            if (existing.isPresent()) return toFavoriteResponse(existing.get());
            BusRoute route = routeRepository.findById(req.routeId())
                .orElseThrow(() -> new ResourceNotFoundException("Route not found: " + req.routeId()));
            fav.setRoute(route);
        } else {
            if (req.stopId() == null) throw new IllegalArgumentException("stopId is required for STOP favorite");
            var existing = favoriteRepository.findByDeviceIdAndFavoriteTypeAndStopId(req.deviceId(), type, req.stopId());
            if (existing.isPresent()) return toFavoriteResponse(existing.get());
            BusStop stop = stopRepository.findById(req.stopId())
                .orElseThrow(() -> new ResourceNotFoundException("Stop not found: " + req.stopId()));
            fav.setStop(stop);
        }

        return toFavoriteResponse(favoriteRepository.save(fav));
    }

    @Transactional
    public void removeFavorite(Long favoriteId) {
        if (!favoriteRepository.existsById(favoriteId)) {
            throw new ResourceNotFoundException("Favorite not found: " + favoriteId);
        }
        favoriteRepository.deleteById(favoriteId);
    }

    @Transactional(readOnly = true)
    public NotificationPreferenceDto getNotificationPreferences(String deviceId) {
        NotificationPreference pref = preferenceRepository.findByDeviceId(deviceId)
            .orElseGet(() -> {
                NotificationPreference d = new NotificationPreference();
                d.setDeviceId(deviceId);
                return d;
            });
        return toPrefDto(pref);
    }

    @Transactional
    public NotificationPreferenceDto saveNotificationPreferences(NotificationPreferenceDto req) {
        NotificationPreference pref = preferenceRepository.findByDeviceId(req.deviceId())
            .orElseGet(NotificationPreference::new);
        pref.setDeviceId(req.deviceId());
        pref.setFcmToken(req.fcmToken());
        pref.setDelayAlertsEnabled(req.delayAlertsEnabled());
        pref.setCrowdAlertsEnabled(req.crowdAlertsEnabled());
        pref.setServiceUpdatesEnabled(req.serviceUpdatesEnabled());
        pref.setUpdatedAt(Instant.now());
        return toPrefDto(preferenceRepository.save(pref));
    }

    private FavoriteDto.Response toFavoriteResponse(UserFavorite fav) {
        RouteSummaryDto routeDto = null;
        if (fav.getRoute() != null) {
            routeDto = mapper.toRouteSummaryDto(
                fav.getRoute(),
                busRepository.findByRouteIdOrderByEtaNextStopMinAsc(fav.getRoute().getId())
            );
        }
        return new FavoriteDto.Response(
            fav.getId(),
            fav.getDeviceId(),
            fav.getFavoriteType().name(),
            routeDto,
            mapper.toStopDto(fav.getStop()),
            fav.getCreatedAt()
        );
    }

    private NotificationPreferenceDto toPrefDto(NotificationPreference pref) {
        return new NotificationPreferenceDto(
            pref.getDeviceId(),
            pref.getFcmToken(),
            pref.isDelayAlertsEnabled(),
            pref.isCrowdAlertsEnabled(),
            pref.isServiceUpdatesEnabled(),
            pref.getUpdatedAt()
        );
    }
}
