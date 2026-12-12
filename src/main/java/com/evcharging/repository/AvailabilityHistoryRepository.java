package com.evcharging.repository;

import com.evcharging.entity.AvailabilityHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AvailabilityHistoryRepository extends JpaRepository<AvailabilityHistory, Long> {
    List<AvailabilityHistory> findTop24ByStationIdOrderBySampledAtDesc(Long stationId);
}
