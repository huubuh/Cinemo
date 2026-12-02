package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.ShowtimeSeat;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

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

    // clear để entity đã load không giữ trạng thái cũ
    @Modifying(flushAutomatically = true, clearAutomatically = true)
    @Query("""
            update versioned ShowtimeSeat s
            set s.status = com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus.AVAILABLE, s.heldByBooking = null
            where s.heldByBooking.id in :bookingIds
              and s.status = com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus.HELD
            """)
    int releaseHeld(@Param("bookingIds") Collection<UUID> bookingIds);
}
