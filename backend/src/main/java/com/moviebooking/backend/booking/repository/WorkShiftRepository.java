package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.dto.response.CurrentShiftResponse;
import com.moviebooking.backend.booking.dto.response.ShiftResponse;
import com.moviebooking.backend.booking.model.WorkShift;
import com.moviebooking.backend.booking.model.enums.ShiftStatus;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;
import java.util.UUID;

public interface WorkShiftRepository extends JpaRepository<WorkShift, UUID> {

    String SELECT_RESPONSE = """
            select new com.moviebooking.backend.booking.dto.response.ShiftResponse(
                s.id, u.fullName, s.cinemaId, c.name, s.startsAt, s.endsAt, s.openingCash,
                (select coalesce(sum(b.totalAmount), 0) from Booking b where b.shift = s
                    and b.paymentMethod = com.moviebooking.backend.booking.model.enums.CounterPayment.CASH),
                (select coalesce(sum(b.totalAmount), 0) from Booking b where b.refundShift = s
                    and b.paymentMethod = com.moviebooking.backend.booking.model.enums.CounterPayment.CASH),
                (select coalesce(sum(b.totalAmount), 0) from Booking b where b.shift = s
                    and b.confirmedAt is not null
                    and b.paymentMethod = com.moviebooking.backend.booking.model.enums.CounterPayment.BANK_TRANSFER),
                (select coalesce(sum(b.totalAmount), 0) from Booking b where b.refundShift = s
                    and b.paymentMethod = com.moviebooking.backend.booking.model.enums.CounterPayment.BANK_TRANSFER),
                s.closingCash, s.report)
            from WorkShift s join s.staff u join s.cinema c
            """;

    boolean existsByStaffIdAndStatus(UUID staffId, ShiftStatus status);

    @Query(SELECT_RESPONSE + "where s.id = :id")
    ShiftResponse findResponse(@Param("id") UUID id);

    Optional<CurrentShiftResponse> findByStaffIdAndStatus(UUID staffId, ShiftStatus status);

    @Query(value = SELECT_RESPONSE + """
            where (:cinemaId is null or s.cinemaId = :cinemaId) order by s.startsAt desc, s.id
            """,
            countQuery = "select count(s) from WorkShift s where (:cinemaId is null or s.cinemaId = :cinemaId)")
    Page<ShiftResponse> search(@Param("cinemaId") UUID cinemaId, Pageable pageable);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            select s from WorkShift s
            where s.staffId = :staffId and s.status = com.moviebooking.backend.booking.model.enums.ShiftStatus.OPEN
            """)
    Optional<WorkShift> findOpenForUpdate(@Param("staffId") UUID staffId);
}
