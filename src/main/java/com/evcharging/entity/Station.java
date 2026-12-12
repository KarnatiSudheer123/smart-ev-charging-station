package com.evcharging.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;

@Entity
@Table(name = "stations")
public class Station {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String name;

    @Column(nullable = false, length = 255)
    private String address;

    @Column(nullable = false, precision = 10, scale = 7)
    private BigDecimal latitude;

    @Column(nullable = false, precision = 10, scale = 7)
    private BigDecimal longitude;

    @Column(nullable = false, precision = 10, scale = 4)
    private BigDecimal pricePerKwh;

    @Column(length = 100)
    private String operatingHours;

    @Column(nullable = false)
    private boolean active = true;

    protected Station() {}

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getAddress() { return address; }
    public BigDecimal getLatitude() { return latitude; }
    public BigDecimal getLongitude() { return longitude; }
    public BigDecimal getPricePerKwh() { return pricePerKwh; }
    public String getOperatingHours() { return operatingHours; }
    public boolean isActive() { return active; }

    public void update(
        String name,
        String address,
        BigDecimal latitude,
        BigDecimal longitude,
        BigDecimal pricePerKwh,
        String operatingHours,
        boolean active
    ) {
        this.name = name;
        this.address = address;
        this.latitude = latitude;
        this.longitude = longitude;
        this.pricePerKwh = pricePerKwh;
        this.operatingHours = operatingHours;
        this.active = active;
    }

    public static Station create(
        String name,
        String address,
        BigDecimal latitude,
        BigDecimal longitude,
        BigDecimal pricePerKwh,
        String operatingHours
    ) {
        Station station = new Station();
        station.name = name;
        station.address = address;
        station.latitude = latitude;
        station.longitude = longitude;
        station.pricePerKwh = pricePerKwh;
        station.operatingHours = operatingHours;
        station.active = true;
        return station;
    }
}
