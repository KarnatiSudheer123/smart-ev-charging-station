package com.evcharging.service;

import com.evcharging.dto.PredictionResponse;
import com.evcharging.entity.PredictionResult;
import com.evcharging.entity.Station;
import com.evcharging.repository.AvailabilityHistoryRepository;
import com.evcharging.repository.ChargerRepository;
import com.evcharging.repository.PredictionResultRepository;
import com.evcharging.repository.StationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;

@Service
public class PredictionService {
    private final StationRepository stationRepository;
    private final ChargerRepository chargerRepository;
    private final AvailabilityHistoryRepository availabilityHistoryRepository;
    private final PredictionResultRepository predictionResultRepository;

    public PredictionService(
        StationRepository stationRepository,
        ChargerRepository chargerRepository,
        AvailabilityHistoryRepository availabilityHistoryRepository,
        PredictionResultRepository predictionResultRepository
    ) {
        this.stationRepository = stationRepository;
        this.chargerRepository = chargerRepository;
        this.availabilityHistoryRepository = availabilityHistoryRepository;
        this.predictionResultRepository = predictionResultRepository;
    }

    @Transactional
    public PredictionResponse predict(Long stationId, LocalDateTime targetTime) {
        Station station = stationRepository.findById(stationId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Station not found"));
        if (targetTime == null) targetTime = LocalDateTime.now().plusHours(1);

        int total = chargerRepository.findByStationId(stationId).size();
        int hour = targetTime.getHour();
        int weekendBoost = targetTime.getDayOfWeek().getValue() >= 6 ? 8 : 0;
        int peakBoost = (hour >= 17 && hour <= 20) ? 18 : (hour >= 7 && hour <= 9) ? 12 : 0;
        int occupancy = Math.min(95, 35 + weekendBoost + peakBoost);
        int available = Math.max(0, total - (int) Math.round(total * occupancy / 100.0));
        String recommendation = available >= Math.max(1, total / 3)
            ? "A booking around " + targetTime.toLocalTime().withMinute(0).withSecond(0)
            : "Consider an earlier or later time with fewer predicted reservations";

        PredictionResult saved = predictionResultRepository.save(new PredictionResult(
            station,
            targetTime,
            occupancy,
            available,
            recommendation
        ));

        return new PredictionResponse(
            station.getId(),
            station.getName(),
            saved.getTargetTime(),
            saved.getPredictedOccupancyPercent(),
            saved.getExpectedAvailableChargers(),
            total,
            saved.getRecommendation(),
            "RULE_BASED_BASELINE"
        );
    }
}
