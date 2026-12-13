package com.smartnashik.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "buses")
public class Bus {

    public enum CrowdLevel {
        LOW, MEDIUM, HIGH;

        public static CrowdLevel fromOccupancy(int occupancyPercent) {
            if (occupancyPercent < 45) return LOW;
            if (occupancyPercent < 75) return MEDIUM;
            return HIGH;
        }
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "vehicle_number", nullable = false, unique = true, length = 24)
    private String vehicleNumber;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "route_id", nullable = false)
    private BusRoute route;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "current_stop_id")
    private BusStop currentStop;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "next_stop_id")
    private BusStop nextStop;

    @Column(nullable = false)
    private Double latitude;

    @Column(nullable = false)
    private Double longitude;

    @Column(name = "heading_deg", nullable = false)
    private Integer headingDeg = 0;

    @Column(name = "speed_kmh", nullable = false)
    private Double speedKmh = 0.0;

    @Column(name = "occupancy_percent", nullable = false)
    private Integer occupancyPercent;

    @Enumerated(EnumType.STRING)
    @Column(name = "crowd_level", nullable = false, length = 16)
    private CrowdLevel crowdLevel;

    @Column(name = "eta_next_stop_min", nullable = false)
    private Integer etaNextStopMin = 0;

    @Column(name = "delay_minutes", nullable = false)
    private Integer delayMinutes = 0;

    @Column(nullable = false, length = 24)
    private String status = "ON_TIME";

    @Column(name = "is_gps_verified", nullable = false)
    private boolean gpsVerified = false;

    @Column(name = "data_source", nullable = false, length = 32)
    private String dataSource = "DEMO_SIMULATED";

    @Column(name = "last_updated", nullable = false)
    private Instant lastUpdated = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getVehicleNumber() { return vehicleNumber; }
    public void setVehicleNumber(String vehicleNumber) { this.vehicleNumber = vehicleNumber; }
    public BusRoute getRoute() { return route; }
    public void setRoute(BusRoute route) { this.route = route; }
    public BusStop getCurrentStop() { return currentStop; }
    public void setCurrentStop(BusStop currentStop) { this.currentStop = currentStop; }
    public BusStop getNextStop() { return nextStop; }
    public void setNextStop(BusStop nextStop) { this.nextStop = nextStop; }
    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
    public Integer getHeadingDeg() { return headingDeg; }
    public void setHeadingDeg(Integer headingDeg) { this.headingDeg = headingDeg; }
    public Double getSpeedKmh() { return speedKmh; }
    public void setSpeedKmh(Double speedKmh) { this.speedKmh = speedKmh; }
    public Integer getOccupancyPercent() { return occupancyPercent; }
    public void setOccupancyPercent(Integer occupancyPercent) {
        this.occupancyPercent = occupancyPercent;
        this.crowdLevel = CrowdLevel.fromOccupancy(occupancyPercent);
    }
    public CrowdLevel getCrowdLevel() { return crowdLevel; }
    public void setCrowdLevel(CrowdLevel crowdLevel) { this.crowdLevel = crowdLevel; }
    public Integer getEtaNextStopMin() { return etaNextStopMin; }
    public void setEtaNextStopMin(Integer etaNextStopMin) { this.etaNextStopMin = etaNextStopMin; }
    public Integer getDelayMinutes() { return delayMinutes; }
    public void setDelayMinutes(Integer delayMinutes) { this.delayMinutes = delayMinutes; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public boolean isGpsVerified() { return gpsVerified; }
    public void setGpsVerified(boolean gpsVerified) { this.gpsVerified = gpsVerified; }
    public String getDataSource() { return dataSource; }
    public void setDataSource(String dataSource) { this.dataSource = dataSource; }
    public Instant getLastUpdated() { return lastUpdated; }
    public void setLastUpdated(Instant lastUpdated) { this.lastUpdated = lastUpdated; }
}
