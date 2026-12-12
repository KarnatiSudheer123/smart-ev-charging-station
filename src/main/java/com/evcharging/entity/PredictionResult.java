package com.evcharging.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Entity
@Table(name = "prediction_results")
public class PredictionResult {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "station_id")
    private Station station;

    @Column(nullable = false)
    private LocalDateTime targetTime;

    @Column(nullable = false)
    private int predictedOccupancyPercent;

    @Column(nullable = false)
    private int expectedAvailableChargers;

    @Column(nullable = false)
    private String recommendation;

    protected PredictionResult() {}

    public PredictionResult(
        Station station,
        LocalDateTime targetTime,
        int predictedOccupancyPercent,
        int expectedAvailableChargers,
        String recommendation
    ) {
        this.station = station;
        this.targetTime = targetTime;
        this.predictedOccupancyPercent = predictedOccupancyPercent;
        this.expectedAvailableChargers = expectedAvailableChargers;
        this.recommendation = recommendation;
    }

    public Station getStation() { return station; }
    public LocalDateTime getTargetTime() { return targetTime; }
    public int getPredictedOccupancyPercent() { return predictedOccupancyPercent; }
    public int getExpectedAvailableChargers() { return expectedAvailableChargers; }
    public String getRecommendation() { return recommendation; }
}
