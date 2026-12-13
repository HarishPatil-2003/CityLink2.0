package com.smartnashik.service;

import com.smartnashik.dto.BusStatusDto;
import com.smartnashik.entity.Bus;
import com.smartnashik.repository.BusRepository;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

/**
 * Periodically advances DEMO_SIMULATED bus telemetry so the mobile app and WebSocket
 * subscribers observe realistic occupancy, ETA, and coordinate updates.
 */
@Component
public class DemoTelemetrySimulator {

    private final BusRepository busRepository;
    private final TransitMapper mapper;
    private final SimpMessagingTemplate messagingTemplate;

    public DemoTelemetrySimulator(
        BusRepository busRepository,
        TransitMapper mapper,
        SimpMessagingTemplate messagingTemplate
    ) {
        this.busRepository = busRepository;
        this.mapper = mapper;
        this.messagingTemplate = messagingTemplate;
    }

    @Scheduled(fixedRate = 15000, initialDelay = 15000)
    @Transactional
    public void tickDemoBuses() {
        List<Bus> buses = busRepository.findAll();
        ThreadLocalRandom rng = ThreadLocalRandom.current();
        Instant now = Instant.now();

        for (Bus bus : buses) {
            int occDelta = rng.nextInt(-4, 5);
            int nextOcc = Math.max(12, Math.min(96, bus.getOccupancyPercent() + occDelta));
            bus.setOccupancyPercent(nextOcc);

            int nextEta = bus.getEtaNextStopMin() > 1 ? bus.getEtaNextStopMin() - 1 : rng.nextInt(4, 11);
            bus.setEtaNextStopMin(nextEta);

            bus.setLatitude(bus.getLatitude() + rng.nextDouble(-0.0006, 0.0006));
            bus.setLongitude(bus.getLongitude() + rng.nextDouble(-0.0006, 0.0006));
            bus.setLastUpdated(now);
            bus.setGpsVerified(false);
            bus.setDataSource("DEMO_SIMULATED");
        }

        List<Bus> saved = busRepository.saveAll(buses);
        List<BusStatusDto> payload = saved.stream().map(mapper::toBusStatusDto).toList();
        messagingTemplate.convertAndSend("/topic/buses", payload);
    }
}
