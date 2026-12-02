package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.Booking;
import com.moviebooking.backend.booking.model.enums.BookingStatus;
import jakarta.persistence.LockModeType;
import jakarta.persistence.QueryHint;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.QueryHints;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface BookingRepository extends JpaRepository<Booking, UUID> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select b from Booking b where b.id = :id")
    Optional<Booking> findForUpdate(@Param("id") UUID id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    List<Booking> findAllByCustomerIdAndShowtimeIdAndStatus(UUID customerId, UUID showtimeId, BookingStatus status);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    List<Booking> findAllByShowtimeIdAndStatus(UUID showtimeId, BookingStatus status);

    // Mỗi lúc chỉ một đơn giữ ghế cho cùng khách và suất
    @Query(value = "select count(*) from (select pg_advisory_xact_lock(hashtextextended(:key, 0))) l",
            nativeQuery = true)
    long lockCustomerShowtime(@Param("key") String key);

    Page<Booking> findAllByCustomerId(UUID customerId, Pageable pageable);

    // SKIP LOCKED: bỏ qua đơn đang bị transaction khác khóa
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @QueryHints(@QueryHint(name = "jakarta.persistence.lock.timeout", value = "-2"))
    @Query("""
            select b from Booking b
            where b.status = com.moviebooking.backend.booking.model.enums.BookingStatus.PENDING and b.expiresAt < :now
            order by b.expiresAt
            """)
    List<Booking> findOverdueForUpdate(@Param("now") Instant now, Pageable pageable);
}
