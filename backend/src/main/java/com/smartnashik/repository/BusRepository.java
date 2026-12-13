package com.smartnashik.repository;

import com.smartnashik.entity.Bus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BusRepository extends JpaRepository<Bus, Long> {
    List<Bus> findByRouteIdOrderByEtaNextStopMinAsc(Long routeId);
    List<Bus> findAllByOrderByRouteIdAscEtaNextStopMinAsc();
}
