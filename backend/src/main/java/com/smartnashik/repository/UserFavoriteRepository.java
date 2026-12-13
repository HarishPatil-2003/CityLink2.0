package com.smartnashik.repository;

import com.smartnashik.entity.UserFavorite;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserFavoriteRepository extends JpaRepository<UserFavorite, Long> {
    List<UserFavorite> findByDeviceIdOrderByCreatedAtDesc(String deviceId);
    Optional<UserFavorite> findByDeviceIdAndFavoriteTypeAndRouteId(String deviceId, UserFavorite.FavoriteType type, Long routeId);
    Optional<UserFavorite> findByDeviceIdAndFavoriteTypeAndStopId(String deviceId, UserFavorite.FavoriteType type, Long stopId);
}
