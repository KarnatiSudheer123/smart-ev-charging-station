package com.evcharging.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record StationRequest(
    @NotBlank @Size(max = 180) String name,
    @NotBlank @Size(max = 255) String address,
    @NotNull BigDecimal latitude,
    @NotNull BigDecimal longitude,
    @NotNull @DecimalMin("0.01") BigDecimal pricePerKwh,
    @Size(max = 100) String operatingHours,
    boolean active
) {}
