package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.model.Booking;
import com.moviebooking.backend.booking.model.BookingProduct;

import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.UUID;

public interface BookingExtraService {

    void setProducts(Booking booking, Map<UUID, Integer> quantities);

    void setCoupon(Booking booking, String code);

    void release(Collection<Booking> bookings);

    // Dùng khi đổi ghế
    List<BookingProduct> move(UUID fromId, Booking to);
}
