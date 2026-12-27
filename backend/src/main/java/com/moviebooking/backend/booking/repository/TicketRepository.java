package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

public interface TicketRepository extends JpaRepository<Ticket, UUID> {

    @Query("select t from Ticket t join fetch t.showtimeSeat where t.booking.id in :bookingIds")
    List<Ticket> findAllByBookingIds(@Param("bookingIds") Collection<UUID> bookingIds);

    @Modifying
    @Query("delete from Ticket t where t.booking.id in :bookingIds")
    void deleteAllByBookingIds(@Param("bookingIds") Collection<UUID> bookingIds);
}
