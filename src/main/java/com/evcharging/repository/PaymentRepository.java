package com.evcharging.repository;

import com.evcharging.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByBookingId(Long bookingId);

    @Query("""
        select p from Payment p
        join fetch p.booking b
        join fetch b.charger c
        join fetch c.station s
        join fetch b.user u
        where u.email = :email
        order by p.paymentDate desc
        """)
    List<Payment> findHistoryByEmail(@Param("email") String email);
}
