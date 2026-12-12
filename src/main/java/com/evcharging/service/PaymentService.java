package com.evcharging.service;

import com.evcharging.dto.PaymentResponse;
import com.evcharging.entity.Booking;
import com.evcharging.entity.Payment;
import com.evcharging.entity.User;
import com.evcharging.repository.BookingRepository;
import com.evcharging.repository.PaymentRepository;
import com.evcharging.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {
    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    public PaymentService(
        PaymentRepository paymentRepository,
        BookingRepository bookingRepository,
        UserRepository userRepository
    ) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public PaymentResponse createTestPayment(String email, Long bookingId) {
        User user = userRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Authentication required"));
        Booking booking = bookingRepository.findByIdAndUserId(bookingId, user.getId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found"));

        Payment payment = paymentRepository.findByBookingId(bookingId)
            .orElseGet(() -> paymentRepository.save(new Payment(
                booking,
                "TX-" + UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase(),
                booking.getEstimatedAmount(),
                "TEST MODE"
            )));
        return toResponse(payment);
    }

    @Transactional(readOnly = true)
    public List<PaymentResponse> history(String email) {
        return paymentRepository.findHistoryByEmail(email).stream()
            .map(this::toResponse)
            .toList();
    }

    private PaymentResponse toResponse(Payment payment) {
        Booking booking = payment.getBooking();
        return new PaymentResponse(
            payment.getId(),
            payment.getTransactionId(),
            booking.getBookingReference(),
            booking.getCharger().getStation().getName(),
            payment.getAmount(),
            payment.getStatus().name(),
            payment.getPaymentMethod(),
            payment.getPaymentDate()
        );
    }
}
