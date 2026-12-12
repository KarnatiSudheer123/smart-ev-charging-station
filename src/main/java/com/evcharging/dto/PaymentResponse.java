package com.evcharging.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PaymentResponse(
    Long id,
    String transactionId,
    String bookingReference,
    String stationName,
    BigDecimal amount,
    String status,
    String paymentMethod,
    LocalDateTime paymentDate
) {}
