package com.smartnashik.repository;

import com.smartnashik.entity.ServiceAlert;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ServiceAlertRepository extends JpaRepository<ServiceAlert, Long> {
    List<ServiceAlert> findByActiveTrueOrderByCreatedAtDesc();
    List<ServiceAlert> findByRouteIdAndActiveTrueOrderByCreatedAtDesc(Long routeId);
}
