package com.evcharging.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Entity
@Table(name = "availability_history")
public class AvailabilityHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "station_id")
    private Station station;

    @Column(nullable = false)
    private LocalDateTime sampledAt;

    @Column(nullable = false)
    private int availableChargers;

    @Column(nullable = false)
    private int occupiedChargers;

    protected AvailabilityHistory() {}

    public AvailabilityHistory(Station station, LocalDateTime sampledAt, int availableChargers, int occupiedChargers) {
        this.station = station;
        this.sampledAt = sampledAt;
        this.availableChargers = availableChargers;
        this.occupiedChargers = occupiedChargers;
    }

    public Station getStation() { return station; }
    public LocalDateTime getSampledAt() { return sampledAt; }
    public int getAvailableChargers() { return availableChargers; }
    public int getOccupiedChargers() { return occupiedChargers; }
}
