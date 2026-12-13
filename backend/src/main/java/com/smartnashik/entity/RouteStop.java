package com.smartnashik.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "route_stops")
public class RouteStop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "route_id", nullable = false)
    private BusRoute route;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "stop_id", nullable = false)
    private BusStop stop;

    @Column(name = "stop_sequence", nullable = false)
    private Integer stopSequence;

    @Column(name = "distance_from_start_km", nullable = false)
    private Double distanceFromStartKm;

    @Column(name = "eta_offset_min", nullable = false)
    private Integer etaOffsetMin;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public BusRoute getRoute() { return route; }
    public void setRoute(BusRoute route) { this.route = route; }
    public BusStop getStop() { return stop; }
    public void setStop(BusStop stop) { this.stop = stop; }
    public Integer getStopSequence() { return stopSequence; }
    public void setStopSequence(Integer stopSequence) { this.stopSequence = stopSequence; }
    public Double getDistanceFromStartKm() { return distanceFromStartKm; }
    public void setDistanceFromStartKm(Double distanceFromStartKm) { this.distanceFromStartKm = distanceFromStartKm; }
    public Integer getEtaOffsetMin() { return etaOffsetMin; }
    public void setEtaOffsetMin(Integer etaOffsetMin) { this.etaOffsetMin = etaOffsetMin; }
}
