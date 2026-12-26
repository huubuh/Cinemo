package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.BookingProduct;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

public interface BookingProductRepository extends JpaRepository<BookingProduct, UUID> {

    @Query("select p from BookingProduct p where p.booking.id in :bookingIds order by p.productName, p.id")
    List<BookingProduct> findAllByBookingIds(@Param("bookingIds") Collection<UUID> bookingIds);
}
