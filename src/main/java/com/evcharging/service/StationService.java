package com.evcharging.service;

import com.evcharging.dto.ChargerResponse;
import com.evcharging.dto.StationResponse;
import com.evcharging.entity.Charger;
import com.evcharging.entity.Station;
import com.evcharging.repository.ChargerRepository;
import com.evcharging.repository.StationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.List;

@Service
public class StationService {
    private final StationRepository stationRepository;
    private final ChargerRepository chargerRepository;

    public StationService(StationRepository stationRepository, ChargerRepository chargerRepository) {
        this.stationRepository = stationRepository;
        this.chargerRepository = chargerRepository;
    }

    public List<StationResponse> findNearby(Double latitude, Double longitude, Double radiusKm) {
        return stationRepository.findByActiveTrue().stream()
            .map(station -> toResponse(station, latitude, longitude))
            .filter(response -> radiusKm == null || response.distanceKm() <= radiusKm)
            .sorted(Comparator.comparing(StationResponse::distanceKm,
                Comparator.nullsLast(Comparator.naturalOrder())))
            .toList();
    }

    public StationResponse getById(Long id, Double latitude, Double longitude) {
        Station station = stationRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Station not found"));
        if (!station.isActive()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Station not found");
        }
        return toResponse(station, latitude, longitude);
    }

    private StationResponse toResponse(Station station, Double latitude, Double longitude) {
        List<Charger> chargers = chargerRepository.findByStationId(station.getId());
        List<ChargerResponse> chargerResponses = chargers.stream()
            .map(charger -> new ChargerResponse(
                charger.getId(),
                charger.getChargerCode(),
                charger.getConnectorType(),
                charger.getPowerKw(),
                charger.getStatus().name()
            ))
            .toList();

        long available = chargers.stream()
            .filter(charger -> charger.getStatus() == Charger.Status.AVAILABLE)
            .count();

        Double distance = latitude != null && longitude != null
            ? haversineKm(latitude, longitude,
                station.getLatitude().doubleValue(),
                station.getLongitude().doubleValue())
            : null;

        return new StationResponse(
            station.getId(),
            station.getName(),
            station.getAddress(),
            station.getLatitude(),
            station.getLongitude(),
            station.getPricePerKwh(),
            station.getOperatingHours(),
            distance,
            chargers.size(),
            available,
            chargerResponses
        );
    }

    private double haversineKm(double lat1, double lon1, double lat2, double lon2) {
        double earthRadiusKm = 6371.0;
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        double sinLat = Math.sin(latDistance / 2);
        double sinLon = Math.sin(lonDistance / 2);
        double a = sinLat * sinLat
            + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
            * sinLon * sinLon;
        return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }
}
