package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.booking.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class BookingExpiryJob {

    private final BookingService bookingService;

    @Scheduled(fixedDelay = 60_000)
    public void expireOverdueBookings() {
        bookingService.expireOverdue();
    }
}
