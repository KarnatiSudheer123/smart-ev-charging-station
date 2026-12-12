package com.evcharging.dto;

import java.time.LocalDateTime;

public record PredictionResponse(
    Long stationId,
    String stationName,
    LocalDateTime targetTime,
    int predictedOccupancyPercent,
    int expectedAvailableChargers,
    int totalChargers,
    String recommendedBookingTime,
    String modelType
) {}
