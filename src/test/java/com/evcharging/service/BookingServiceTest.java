package com.evcharging.service;

import com.evcharging.dto.CreateBookingRequest;
import com.evcharging.entity.User;
import com.evcharging.repository.BookingRepository;
import com.evcharging.repository.ChargerRepository;
import com.evcharging.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class BookingServiceTest {
    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private ChargerRepository chargerRepository;

    @Mock
    private UserRepository userRepository;

    @Test
    void rejectsPastBookingTimesBeforeCheckingTheCharger() {
        BookingService service = new BookingService(
            bookingRepository,
            chargerRepository,
            userRepository
        );
        when(userRepository.findByEmailIgnoreCase("driver@example.com"))
            .thenReturn(Optional.of(new User(
                "Demo Driver",
                "driver@example.com",
                "5550100",
                "encoded-password"
            )));

        LocalDateTime past = LocalDateTime.now().minusHours(1);
        CreateBookingRequest request = new CreateBookingRequest(
            1L,
            past,
            past.plusMinutes(30),
            "Tesla Model 3"
        );

        ResponseStatusException exception = assertThrows(
            ResponseStatusException.class,
            () -> service.create("driver@example.com", request)
        );
        assertEquals(400, exception.getStatusCode().value());
    }
}
