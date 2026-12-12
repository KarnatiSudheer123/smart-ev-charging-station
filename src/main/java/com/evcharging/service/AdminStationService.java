package com.evcharging.service;

import com.evcharging.dto.ChargerRequest;
import com.evcharging.dto.ChargerResponse;
import com.evcharging.dto.StationRequest;
import com.evcharging.dto.StationResponse;
import com.evcharging.entity.Charger;
import com.evcharging.entity.Station;
import com.evcharging.repository.ChargerRepository;
import com.evcharging.repository.StationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class AdminStationService {
    private final StationRepository stationRepository;
    private final ChargerRepository chargerRepository;

    public AdminStationService(StationRepository stationRepository, ChargerRepository chargerRepository) {
        this.stationRepository = stationRepository;
        this.chargerRepository = chargerRepository;
    }

    @Transactional
    public StationResponse create(StationRequest request) {
        Station station = Station.create(
            request.name().trim(), request.address().trim(), request.latitude(),
            request.longitude(), request.pricePerKwh(), request.operatingHours()
        );
        station = stationRepository.save(station);
        return toStationResponse(station);
    }

    @Transactional
    public StationResponse update(Long id, StationRequest request) {
        Station station = getStation(id);
        station.update(
            request.name().trim(), request.address().trim(), request.latitude(),
            request.longitude(), request.pricePerKwh(), request.operatingHours(), request.active()
        );
        return toStationResponse(stationRepository.save(station));
    }

    @Transactional
    public void delete(Long id) {
        stationRepository.delete(getStation(id));
    }

    @Transactional
    public ChargerResponse createCharger(Long stationId, ChargerRequest request) {
        Station station = getStation(stationId);
        Charger charger = chargerRepository.save(Charger.create(
            station, request.chargerCode().trim(), request.connectorType().trim(), request.powerKw()
        ));
        return toChargerResponse(charger);
    }

    @Transactional
    public ChargerResponse updateChargerStatus(Long chargerId, String status) {
        Charger charger = chargerRepository.findById(chargerId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Charger not found"));
        try {
            charger.updateStatus(Charger.Status.valueOf(status.toUpperCase()));
        } catch (IllegalArgumentException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid charger status");
        }
        return toChargerResponse(chargerRepository.save(charger));
    }

    @Transactional(readOnly = true)
    public List<StationResponse> list() {
        return stationRepository.findAll().stream().map(this::toStationResponse).toList();
    }

    private Station getStation(Long id) {
        return stationRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Station not found"));
    }

    private StationResponse toStationResponse(Station station) {
        List<Charger> chargers = chargerRepository.findByStationId(station.getId());
        long available = chargers.stream()
            .filter(charger -> charger.getStatus() == Charger.Status.AVAILABLE)
            .count();
        return new StationResponse(
            station.getId(), station.getName(), station.getAddress(), station.getLatitude(),
            station.getLongitude(), station.getPricePerKwh(), station.getOperatingHours(),
            null, chargers.size(), available,
            chargers.stream().map(this::toChargerResponse).toList()
        );
    }

    private ChargerResponse toChargerResponse(Charger charger) {
        return new ChargerResponse(
            charger.getId(), charger.getChargerCode(), charger.getConnectorType(),
            charger.getPowerKw(), charger.getStatus().name()
        );
    }
}
