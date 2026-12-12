package com.evcharging.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "bookings")
public class Booking {
    public enum Status {
        PENDING, CONFIRMED, CANCELLED, COMPLETED, EXPIRED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 40)
    private String bookingReference;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "charger_id")
    private Charger charger;

    @Column(nullable = false)
    private LocalDateTime startTime;

    @Column(nullable = false)
    private LocalDateTime endTime;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal estimatedAmount;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status = Status.PENDING;

    @Column(length = 120)
    private String vehicleName;

    protected Booking() {}

    public Booking(
        String bookingReference,
        User user,
        Charger charger,
        LocalDateTime startTime,
        LocalDateTime endTime,
        BigDecimal estimatedAmount,
        String vehicleName
    ) {
        this.bookingReference = bookingReference;
        this.user = user;
        this.charger = charger;
        this.startTime = startTime;
        this.endTime = endTime;
        this.estimatedAmount = estimatedAmount;
        this.vehicleName = vehicleName;
    }

    public Long getId() { return id; }
    public String getBookingReference() { return bookingReference; }
    public User getUser() { return user; }
    public Charger getCharger() { return charger; }
    public LocalDateTime getStartTime() { return startTime; }
    public LocalDateTime getEndTime() { return endTime; }
    public BigDecimal getEstimatedAmount() { return estimatedAmount; }
    public Status getStatus() { return status; }
    public String getVehicleName() { return vehicleName; }

    public void confirm() { this.status = Status.CONFIRMED; }
    public void cancel() { this.status = Status.CANCELLED; }
}
