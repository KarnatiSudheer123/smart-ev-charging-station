package com.evcharging.dto;

import java.math.BigDecimal;

public record ChargerResponse(
    Long id,
    String chargerCode,
    String connectorType,
    BigDecimal powerKw,
    String status
) {}
