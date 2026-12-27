package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.BookingCouponRequest;
import com.moviebooking.backend.booking.dto.request.BookingProductsRequest;
import com.moviebooking.backend.booking.dto.request.BookingRequest;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.BookingSummaryResponse;
import com.moviebooking.backend.booking.dto.response.SeatMapResponse;
import com.moviebooking.backend.booking.model.enums.BookingStatus;
import com.moviebooking.backend.common.dto.response.PageResponse;

import java.math.BigDecimal;
import java.util.UUID;

public interface BookingService {

    SeatMapResponse getSeatMap(UUID showtimeId);

    BookingResponse create(UUID customerId, BookingRequest request);

    PageResponse<BookingResponse> listMine(UUID customerId, boolean upcoming, int page, int size);

    PageResponse<BookingSummaryResponse> list(String q, BookingStatus status, int page, int size);

    BookingResponse getById(UUID id);

    BookingResponse getMine(UUID id, UUID customerId);

    BookingResponse setProducts(UUID id, UUID customerId, BookingProductsRequest request);

    BookingResponse setCoupon(UUID id, UUID customerId, BookingCouponRequest request);

    BookingResponse cancel(UUID id, UUID customerId);

    BookingResponse confirmFree(UUID id, UUID customerId);

    BookingResponse confirm(UUID id);

    // Tổng tiền có thể đổi lúc đang trả tiền
    BookingResponse confirmPaid(UUID id, BigDecimal paidAmount);

    void expireOverdue();

    boolean hasWatched(UUID customerId, UUID movieId);
}
