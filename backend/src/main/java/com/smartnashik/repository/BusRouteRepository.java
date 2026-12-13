package com.smartnashik.repository;

import com.smartnashik.entity.BusRoute;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface BusRouteRepository extends JpaRepository<BusRoute, Long> {

    Optional<BusRoute> findByRouteNumberIgnoreCase(String routeNumber);

    @Query("SELECT DISTINCT r FROM BusRoute r " +
           "LEFT JOIN r.stops rs " +
           "LEFT JOIN rs.stop s " +
           "WHERE r.active = true AND (" +
           "LOWER(r.routeNumber) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(r.name) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(r.sourceStop.name) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(r.destinationStop.name) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
           "LOWER(s.name) LIKE LOWER(CONCAT('%', :q, '%'))) " +
           "ORDER BY r.routeNumber ASC")
    List<BusRoute> searchRoutes(@Param("q") String query);

    List<BusRoute> findByActiveTrueOrderByRouteNumberAsc();
}
