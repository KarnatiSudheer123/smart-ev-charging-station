package com.evcharging.dto;

import java.math.BigDecimal;
import java.util.List;

public record StationResponse(
    Long id,
    String name,
    String address,
    BigDecimal latitude,
    BigDecimal longitude,
    BigDecimal pricePerKwh,
    String operatingHours,
    Double distanceKm,
    long totalChargers,
    long availableChargers,
    List<ChargerResponse> chargers
) {}
