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

import java.math.BigDecimal;

@Entity
@Table(name = "chargers")
public class Charger {
    public enum Status {
        AVAILABLE, RESERVED, CHARGING, OCCUPIED, OUT_OF_SERVICE
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 30)
    private String chargerCode;

    @Column(nullable = false, length = 30)
    private String connectorType;

    @Column(nullable = false, precision = 8, scale = 2)
    private BigDecimal powerKw;

    @jakarta.persistence.Enumerated(jakarta.persistence.EnumType.STRING)
    @Column(nullable = false, length = 30)
    private Status status = Status.AVAILABLE;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "station_id")
    private Station station;

    protected Charger() {}

    public Long getId() { return id; }
    public String getChargerCode() { return chargerCode; }
    public String getConnectorType() { return connectorType; }
    public BigDecimal getPowerKw() { return powerKw; }
    public Status getStatus() { return status; }
    public Station getStation() { return station; }

    public static Charger create(
        Station station,
        String chargerCode,
        String connectorType,
        BigDecimal powerKw
    ) {
        Charger charger = new Charger();
        charger.station = station;
        charger.chargerCode = chargerCode;
        charger.connectorType = connectorType;
        charger.powerKw = powerKw;
        charger.status = Status.AVAILABLE;
        return charger;
    }

    public void updateStatus(Status status) {
        this.status = status;
    }
}
