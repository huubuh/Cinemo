package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.BookingSeat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

public interface BookingSeatRepository extends JpaRepository<BookingSeat, UUID> {

    @Query("select s from BookingSeat s where s.booking.id in :bookingIds")
    List<BookingSeat> findAllByBookingIds(@Param("bookingIds") Collection<UUID> bookingIds);
}
