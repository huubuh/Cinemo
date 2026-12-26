package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.booking.model.enums.BookingStatus;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record BookingSummaryResponse(UUID id, String code, String customerName, String customerEmail,
                                     String movieTitle, Instant startsAt, String cinemaName, String roomName,
                                     BookingStatus status, BigDecimal totalAmount, Instant createdAt) {}
