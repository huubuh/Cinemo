package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.booking.model.enums.BookingStatus;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record BookingResponse(UUID id, String code, UUID showtimeId, UUID cinemaId, BookingStatus status,
                              BigDecimal subtotal, BigDecimal discountAmount, BigDecimal totalAmount,
                              int pointsEarned,
                              String couponCode, Instant expiresAt, Instant confirmedAt, Instant createdAt,
                              List<BookingSeatResponse> seats, List<BookingProductResponse> products,
                              List<TicketResponse> tickets) {}
