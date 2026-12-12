package com.evcharging.repository;

import com.evcharging.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Collection;
import com.evcharging.entity.Booking.Status;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    @Query("""
        select count(b) from Booking b
        where b.charger.id = :chargerId
          and b.status in :statuses
          and b.startTime < :endTime
          and b.endTime > :startTime
        """)
    long countOverlaps(
        @Param("chargerId") Long chargerId,
        @Param("startTime") LocalDateTime startTime,
        @Param("endTime") LocalDateTime endTime,
        @Param("statuses") Collection<Status> statuses
    );

    List<Booking> findByUserIdOrderByStartTimeDesc(Long userId);
    Optional<Booking> findByIdAndUserId(Long id, Long userId);
}
