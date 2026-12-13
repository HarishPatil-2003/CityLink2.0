package com.smartnashik.entity;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "notification_preferences")
public class NotificationPreference {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "device_id", nullable = false, unique = true, length = 120)
    private String deviceId;

    @Column(name = "fcm_token", length = 255)
    private String fcmToken;

    @Column(name = "delay_alerts_enabled", nullable = false)
    private boolean delayAlertsEnabled = true;

    @Column(name = "crowd_alerts_enabled", nullable = false)
    private boolean crowdAlertsEnabled = true;

    @Column(name = "service_updates_enabled", nullable = false)
    private boolean serviceUpdatesEnabled = true;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getDeviceId() { return deviceId; }
    public void setDeviceId(String deviceId) { this.deviceId = deviceId; }
    public String getFcmToken() { return fcmToken; }
    public void setFcmToken(String fcmToken) { this.fcmToken = fcmToken; }
    public boolean isDelayAlertsEnabled() { return delayAlertsEnabled; }
    public void setDelayAlertsEnabled(boolean delayAlertsEnabled) { this.delayAlertsEnabled = delayAlertsEnabled; }
    public boolean isCrowdAlertsEnabled() { return crowdAlertsEnabled; }
    public void setCrowdAlertsEnabled(boolean crowdAlertsEnabled) { this.crowdAlertsEnabled = crowdAlertsEnabled; }
    public boolean isServiceUpdatesEnabled() { return serviceUpdatesEnabled; }
    public void setServiceUpdatesEnabled(boolean serviceUpdatesEnabled) { this.serviceUpdatesEnabled = serviceUpdatesEnabled; }
    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
