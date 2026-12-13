package com.smartnashik.entity;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "bus_routes")
public class BusRoute {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "route_number", nullable = false, unique = true, length = 20)
    private String routeNumber;

    @Column(nullable = false, length = 160)
    private String name;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "source_stop_id", nullable = false)
    private BusStop sourceStop;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "destination_stop_id", nullable = false)
    private BusStop destinationStop;

    @Column(name = "distance_km", nullable = false)
    private Double distanceKm;

    @Column(name = "estimated_duration_min", nullable = false)
    private Integer estimatedDurationMin;

    @Column(name = "frequency_min", nullable = false)
    private Integer frequencyMin;

    @Column(name = "fare_inr", nullable = false)
    private Integer fareInr;

    @Column(name = "is_active", nullable = false)
    private boolean active = true;

    @Column(name = "data_source", nullable = false, length = 32)
    private String dataSource = "DEMO_SIMULATED";

    @Column(name = "last_updated", nullable = false)
    private Instant lastUpdated = Instant.now();

    @OneToMany(mappedBy = "route", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("stopSequence ASC")
    private List<RouteStop> stops = new ArrayList<>();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getRouteNumber() { return routeNumber; }
    public void setRouteNumber(String routeNumber) { this.routeNumber = routeNumber; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public BusStop getSourceStop() { return sourceStop; }
    public void setSourceStop(BusStop sourceStop) { this.sourceStop = sourceStop; }
    public BusStop getDestinationStop() { return destinationStop; }
    public void setDestinationStop(BusStop destinationStop) { this.destinationStop = destinationStop; }
    public Double getDistanceKm() { return distanceKm; }
    public void setDistanceKm(Double distanceKm) { this.distanceKm = distanceKm; }
    public Integer getEstimatedDurationMin() { return estimatedDurationMin; }
    public void setEstimatedDurationMin(Integer estimatedDurationMin) { this.estimatedDurationMin = estimatedDurationMin; }
    public Integer getFrequencyMin() { return frequencyMin; }
    public void setFrequencyMin(Integer frequencyMin) { this.frequencyMin = frequencyMin; }
    public Integer getFareInr() { return fareInr; }
    public void setFareInr(Integer fareInr) { this.fareInr = fareInr; }
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
    public String getDataSource() { return dataSource; }
    public void setDataSource(String dataSource) { this.dataSource = dataSource; }
    public Instant getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(Instant lastUpdated) { this.lastUpdated = lastUpdated; }
    public List<RouteStop> getStops() { return stops; }
    public void setStops(List<RouteStop> stops) { this.stops = stops; }
}
