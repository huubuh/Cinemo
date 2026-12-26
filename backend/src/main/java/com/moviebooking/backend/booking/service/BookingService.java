package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.BookingRequest;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.BookingSummaryResponse;
import com.moviebooking.backend.booking.dto.response.SeatMapResponse;
import com.moviebooking.backend.booking.model.enums.BookingStatus;
import com.moviebooking.backend.common.dto.response.PageResponse;

import java.util.UUID;

public interface BookingService {

    SeatMapResponse getSeatMap(UUID showtimeId);

    BookingResponse create(UUID customerId, BookingRequest request);

    PageResponse<BookingResponse> listMine(UUID customerId, int page, int size);

    PageResponse<BookingSummaryResponse> list(String q, BookingStatus status, int page, int size);

    BookingResponse getById(UUID id);

    BookingResponse getMine(UUID id, UUID customerId);

    BookingResponse cancel(UUID id, UUID customerId);

    // Gọi sau khi thanh toán thành công
    BookingResponse confirm(UUID id);

    void expireOverdue();
}
