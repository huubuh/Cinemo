package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.dto.response.BookingSummaryResponse;
import com.moviebooking.backend.booking.dto.response.ShiftRefundResponse;
import com.moviebooking.backend.booking.model.Booking;
import com.moviebooking.backend.booking.model.enums.BookingStatus;
import jakarta.persistence.LockModeType;
import jakarta.persistence.QueryHint;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.QueryHints;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.Collection;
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
    List<Booking> findAllByShowtimeIdAndStatusIn(UUID showtimeId, Collection<BookingStatus> statuses);

    // Giữ khóa theo tên đến hết giao dịch
    @Query(value = "select count(*) from (select pg_advisory_xact_lock(hashtextextended(:key, 0))) l",
            nativeQuery = true)
    long lock(@Param("key") String key);

    @Query("""
            select count(b) from Booking b
            where b.coupon.id = :couponId and b.customerId = :customerId
              and b.status in (com.moviebooking.backend.booking.model.enums.BookingStatus.PENDING,
                               com.moviebooking.backend.booking.model.enums.BookingStatus.CONFIRMED)
            """)
    long countCouponUses(@Param("couponId") UUID couponId, @Param("customerId") UUID customerId);

    // Đơn đang giữ ghế xếp trước
    @EntityGraph(attributePaths = "coupon")
    @Query("""
            select b from Booking b join b.showtime s
            where b.customerId = :customerId and s.endsAt > :now
              and b.status in (com.moviebooking.backend.booking.model.enums.BookingStatus.PENDING,
                               com.moviebooking.backend.booking.model.enums.BookingStatus.CONFIRMED)
            order by case when b.status = com.moviebooking.backend.booking.model.enums.BookingStatus.PENDING then 0 else 1 end,
                     s.startsAt, b.createdAt desc, b.id
            """)
    Page<Booking> findUpcoming(@Param("customerId") UUID customerId, @Param("now") Instant now, Pageable pageable);

    @EntityGraph(attributePaths = "coupon")
    @Query("""
            select b from Booking b left join b.showtime s
            where b.customerId = :customerId
              and (s is null or s.endsAt <= :now
                   or b.status not in (com.moviebooking.backend.booking.model.enums.BookingStatus.PENDING,
                                       com.moviebooking.backend.booking.model.enums.BookingStatus.CONFIRMED))
            order by b.createdAt desc, b.id
            """)
    Page<Booking> findPast(@Param("customerId") UUID customerId, @Param("now") Instant now, Pageable pageable);

    @Query("""
            select count(b) > 0 from Booking b join b.showtime s
            where b.customerId = :customerId and s.movieId = :movieId and s.endsAt <= :now
              and b.status = com.moviebooking.backend.booking.model.enums.BookingStatus.CONFIRMED
            """)
    boolean hasWatched(@Param("customerId") UUID customerId, @Param("movieId") UUID movieId, @Param("now") Instant now);

    // Đơn quầy có thể thiếu khách, suất
    @Query("""
            select new com.moviebooking.backend.booking.dto.response.BookingSummaryResponse(
                b.id, b.code, u.fullName, u.email, m.title, s.startsAt, c.name, r.name,
                b.status, b.totalAmount, b.createdAt)
            from Booking b
            join b.cinema c left join b.customer u
            left join b.showtime s left join s.movie m left join s.room r
            where (:status is null or b.status = :status)
              and (locate(:q, lower(b.code)) > 0 or locate(:q, u.email) > 0 or locate(:q, lower(u.fullName)) > 0)
            order by b.createdAt desc, b.id
            """)
    Page<BookingSummaryResponse> search(@Param("q") String q, @Param("status") BookingStatus status, Pageable pageable);

    @Query("""
            select new com.moviebooking.backend.booking.dto.response.ShiftRefundResponse(
                b.id, b.code, b.totalAmount, b.paymentMethod, b.confirmedAt, b.refundedAt, b.refundReason)
            from Booking b where b.refundShift.id = :shiftId order by b.refundedAt, b.id
            """)
    List<ShiftRefundResponse> findRefunds(@Param("shiftId") UUID shiftId);

    @Query("""
            select b from Booking b
            where b.shift.staffId = :staffId
              and b.shift.status = com.moviebooking.backend.booking.model.enums.ShiftStatus.OPEN
              and (b.confirmedAt is not null
                   or b.status = com.moviebooking.backend.booking.model.enums.BookingStatus.PENDING)
            order by b.createdAt desc, b.id
            """)
    Page<Booking> findSalesOfOpenShift(@Param("staffId") UUID staffId, Pageable pageable);

    Optional<Booking> findByCode(String code);

    // Mã vé hoặc mã QR
    @Query("select t.booking from Ticket t where t.code = upper(:code) or t.qrToken = :code")
    Optional<Booking> findByTicketCode(@Param("code") String code);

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
