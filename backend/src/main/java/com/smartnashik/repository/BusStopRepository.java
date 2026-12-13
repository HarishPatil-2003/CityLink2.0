package com.smartnashik.repository;

import com.smartnashik.entity.BusStop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BusStopRepository extends JpaRepository<BusStop, Long> {

    @Query("SELECT s FROM BusStop s WHERE LOWER(s.name) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(s.area) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(s.code) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "ORDER BY s.majorHub DESC, s.name ASC")
    List<BusStop> searchStops(@Param("q") String query);

    List<BusStop> findByMajorHubTrueOrderByNameAsc();
}
