package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.dto.response.FreeSeatsResponse;
import com.moviebooking.backend.booking.model.ShowtimeSeat;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.Collection;
import java.util.List;
import java.util.UUID;

public interface ShowtimeSeatRepository extends JpaRepository<ShowtimeSeat, UUID> {

    // Khóa theo thứ tự seatId để tránh deadlock
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from ShowtimeSeat s where s.showtimeId = :showtimeId and s.seatId in :seatIds order by s.seatId")
    List<ShowtimeSeat> findForUpdate(@Param("showtimeId") UUID showtimeId, @Param("seatIds") Collection<UUID> seatIds);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select s from ShowtimeSeat s where s.heldByBooking.id = :bookingId order by s.seatId")
    List<ShowtimeSeat> findHeldForUpdate(@Param("bookingId") UUID bookingId);

    @Query("select s from ShowtimeSeat s left join fetch s.heldByBooking where s.showtimeId = :showtimeId")
    List<ShowtimeSeat> findAllByShowtimeId(@Param("showtimeId") UUID showtimeId);

    // Ghế của đơn quá hạn coi như trống
    @Query("""
            select new com.moviebooking.backend.booking.dto.response.FreeSeatsResponse(s.id,
                (select count(seat) from Seat seat
                 where seat.room.id = s.roomId
                   and seat.status = com.moviebooking.backend.cinema.model.enums.SeatStatus.AVAILABLE
                   and not exists (
                       select 1 from ShowtimeSeat taken left join taken.heldByBooking b
                       where taken.showtimeId = s.id and taken.seatId = seat.id
                         and taken.status <> com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus.AVAILABLE
                         and not (taken.status = com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus.HELD
                                  and b.expiresAt < :now))))
            from Showtime s where s.id in :showtimeIds
            """)
    List<FreeSeatsResponse> countFree(@Param("showtimeIds") Collection<UUID> showtimeIds, @Param("now") Instant now);

    // clear để entity đã load không giữ trạng thái cũ
    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("""
            update versioned ShowtimeSeat s
            set s.status = com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus.AVAILABLE, s.heldByBooking = null
            where s.heldByBooking.id in :bookingIds
            """)
    int release(@Param("bookingIds") Collection<UUID> bookingIds);
}
