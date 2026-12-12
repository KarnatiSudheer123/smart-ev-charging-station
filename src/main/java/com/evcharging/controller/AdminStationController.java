package com.evcharging.controller;

import com.evcharging.dto.ChargerRequest;
import com.evcharging.dto.ChargerResponse;
import com.evcharging.dto.StationRequest;
import com.evcharging.dto.StationResponse;
import com.evcharging.service.AdminStationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/stations")
public class AdminStationController {
    private final AdminStationService adminStationService;

    public AdminStationController(AdminStationService adminStationService) {
        this.adminStationService = adminStationService;
    }

    @GetMapping
    public List<StationResponse> list() {
        return adminStationService.list();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public StationResponse create(@Valid @RequestBody StationRequest request) {
        return adminStationService.create(request);
    }

    @PutMapping("/{id}")
    public StationResponse update(@PathVariable Long id, @Valid @RequestBody StationRequest request) {
        return adminStationService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        adminStationService.delete(id);
    }

    @PostMapping("/{stationId}/chargers")
    @ResponseStatus(HttpStatus.CREATED)
    public ChargerResponse createCharger(
        @PathVariable Long stationId,
        @Valid @RequestBody ChargerRequest request
    ) {
        return adminStationService.createCharger(stationId, request);
    }

    @PatchMapping("/chargers/{chargerId}/status")
    public ChargerResponse updateChargerStatus(
        @PathVariable Long chargerId,
        @RequestParam String status
    ) {
        return adminStationService.updateChargerStatus(chargerId, status);
    }
}
