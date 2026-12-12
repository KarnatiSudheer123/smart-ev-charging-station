package com.evcharging.controller;

import com.evcharging.dto.PaymentResponse;
import com.evcharging.service.PaymentService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/test/{bookingId}")
    @ResponseStatus(HttpStatus.CREATED)
    public PaymentResponse createTestPayment(
        Authentication authentication,
        @PathVariable Long bookingId
    ) {
        return paymentService.createTestPayment(authentication.getName(), bookingId);
    }

    @GetMapping
    public List<PaymentResponse> history(Authentication authentication) {
        return paymentService.history(authentication.getName());
    }
}
