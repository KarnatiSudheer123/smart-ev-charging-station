package com.evcharging.service;

import com.evcharging.dto.BookingResponse;
import com.evcharging.dto.CreateBookingRequest;
import com.evcharging.entity.Booking;
import com.evcharging.entity.Charger;
import com.evcharging.entity.User;
import com.evcharging.repository.BookingRepository;
import com.evcharging.repository.ChargerRepository;
import com.evcharging.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.EnumSet;

@Service
public class BookingService {
    private final BookingRepository bookingRepository;
    private final ChargerRepository chargerRepository;
    private final UserRepository userRepository;

    public BookingService(
        BookingRepository bookingRepository,
        ChargerRepository chargerRepository,
        UserRepository userRepository
    ) {
        this.bookingRepository = bookingRepository;
        this.chargerRepository = chargerRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public BookingResponse create(String email, CreateBookingRequest request) {
        User user = userRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required"));

        if (!request.endTime().isAfter(request.startTime())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "End time must be after start time");
        }
        if (request.startTime().isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Past booking times are not allowed");
        }

        Charger charger = chargerRepository.findLockedById(request.chargerId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Charger not found"));
        if (charger.getStatus() == Charger.Status.OUT_OF_SERVICE
            || charger.getStatus() == Charger.Status.OCCUPIED
            || charger.getStatus() == Charger.Status.CHARGING) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Charger is not available");
        }

        long overlaps = bookingRepository.countOverlaps(
            charger.getId(),
            request.startTime(),
            request.endTime(),
            EnumSet.of(Booking.Status.PENDING, Booking.Status.CONFIRMED)
        );
        if (overlaps > 0) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "The charger is already reserved for this time");
        }

        long minutes = java.time.Duration.between(request.startTime(), request.endTime()).toMinutes();
        double hours = minutes / 60.0;
        BigDecimal estimatedAmount = charger.getStation().getPricePerKwh()
            .multiply(BigDecimal.valueOf(estimatedKwh(charger, hours)));

        Booking booking = new Booking(
            "EV-" + UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase(),
            user,
            charger,
            request.startTime(),
            request.endTime(),
            estimatedAmount.setScale(2, java.math.RoundingMode.HALF_UP),
            request.vehicleName()
        );
        booking.confirm();
        return toResponse(bookingRepository.save(booking));
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> history(String email) {
        User user = userRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required"));
        return bookingRepository.findByUserIdOrderByStartTimeDesc(user.getId()).stream()
            .map(this::toResponse)
            .toList();
    }

    @Transactional
    public BookingResponse cancel(String email, Long bookingId) {
        User user = userRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required"));
        Booking booking = bookingRepository.findByIdAndUserId(bookingId, user.getId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));
        if (booking.getStartTime().isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Past bookings cannot be cancelled");
        }
        if (booking.getStatus() == Booking.Status.CANCELLED) {
            return toResponse(booking);
        }
        booking.cancel();
        return toResponse(bookingRepository.save(booking));
    }

    private double estimatedKwh(Charger charger, double hours) {
        double powerKw = charger.getPowerKw().doubleValue();
        return Math.min(100.0, powerKw * hours * 0.65);
    }

    private BookingResponse toResponse(Booking booking) {
        Charger charger = booking.getCharger();
        return new BookingResponse(
            booking.getId(),
            booking.getBookingReference(),
            charger.getStation().getId(),
            charger.getStation().getName(),
            charger.getId(),
            charger.getChargerCode(),
            booking.getStartTime(),
            booking.getEndTime(),
            booking.getEstimatedAmount(),
            booking.getStatus().name(),
            booking.getVehicleName()
        );
    }
}
