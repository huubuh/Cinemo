package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.dto.response.CheckInResponse;
import com.moviebooking.backend.booking.model.Ticket;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface TicketRepository extends JpaRepository<Ticket, UUID> {

    @Query("select t from Ticket t join fetch t.showtimeSeat where t.booking.id in :bookingIds")
    List<Ticket> findAllByBookingIds(@Param("bookingIds") Collection<UUID> bookingIds);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select t from Ticket t where t.code = upper(:code) or t.qrToken = :code")
    Optional<Ticket> findForUpdate(@Param("code") String code);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select t from Ticket t where t.booking.id = :bookingId")
    List<Ticket> findForUpdateByBookingId(@Param("bookingId") UUID bookingId);

    @Query("""
            select new com.moviebooking.backend.booking.dto.response.CheckInResponse(
                t.code, bs.seatLabel, m.title, m.ageRating, r.name, s.startsAt, s.endsAt)
            from Ticket t
            join t.booking b join b.showtime s join s.movie m join s.room r
            join BookingSeat bs on bs.booking = b and bs.seatId = t.showtimeSeat.seatId
            where t.id = :id
            """)
    CheckInResponse findCheckIn(@Param("id") UUID id);

    @Modifying
    @Query("delete from Ticket t where t.booking.id in :bookingIds")
    void deleteAllByBookingIds(@Param("bookingIds") Collection<UUID> bookingIds);
}
