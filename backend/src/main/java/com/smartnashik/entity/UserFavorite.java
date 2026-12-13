package com.smartnashik.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "user_favorites")
public class UserFavorite {

    public enum FavoriteType {
        ROUTE, STOP
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "device_id", nullable = false, length = 120)
    private String deviceId;

    @Enumerated(EnumType.STRING)
    @Column(name = "favorite_type", nullable = false, length = 16)
    private FavoriteType favoriteType;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "route_id")
    private BusRoute route;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "stop_id")
    private BusStop stop;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getDeviceId() { return deviceId; }
    public void setDeviceId(String deviceId) { this.deviceId = deviceId; }
    public FavoriteType getFavoriteType() { return favoriteType; }
    public void setFavoriteType(FavoriteType favoriteType) { this.favoriteType = favoriteType; }
    public BusRoute getRoute() { return route; }
    public void setRoute(BusRoute route) { this.route = route; }
    public BusStop getStop() { return stop; }
    public void setStop(BusStop stop) { this.stop = stop; }
    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
