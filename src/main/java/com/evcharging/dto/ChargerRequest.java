package com.evcharging.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record ChargerRequest(
    @NotBlank @Size(max = 30) String chargerCode,
    @NotBlank @Size(max = 30) String connectorType,
    @NotNull @DecimalMin("0.1") BigDecimal powerKw
) {}
