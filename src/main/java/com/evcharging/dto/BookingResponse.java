package com.evcharging.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record BookingResponse(
    Long id,
    String bookingReference,
    Long stationId,
    String stationName,
    Long chargerId,
    String chargerCode,
    LocalDateTime startTime,
    LocalDateTime endTime,
    BigDecimal estimatedAmount,
    String status,
    String vehicleName
) {}
