package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.model.Booking;

import java.util.Collection;
import java.util.Map;
import java.util.UUID;

public interface BookingExtraService {

    void setProducts(Booking booking, Map<UUID, Integer> quantities);

    void setCoupon(Booking booking, String code);

    void release(Collection<Booking> bookings);
}
