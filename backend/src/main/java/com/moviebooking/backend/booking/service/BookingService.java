package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.BookingCouponRequest;
import com.moviebooking.backend.booking.dto.request.BookingProductsRequest;
import com.moviebooking.backend.booking.dto.request.BookingRequest;
import com.moviebooking.backend.booking.dto.request.CounterSaleRequest;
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

    // Tổng tiền có thể đổi lúc đang trả tiền
    BookingResponse confirmPaid(UUID id, BigDecimal paidAmount);

    // Bán tại quầy, đơn VNPAY chờ khách trả
    BookingResponse sell(UUID staffId, CounterSaleRequest request);

    // Hủy đơn còn chờ khách trả
    BookingResponse cancelSale(UUID staffId, UUID id);

    // Đơn bán trong ca đang mở, mới nhất trước
    PageResponse<BookingResponse> listSales(UUID staffId, int page, int size);

    // Đơn quầy: hủy và trả tiền từ ca đang mở
    BookingResponse refundSale(UUID staffId, UUID id, String reason);

    void expireOverdue();

    boolean hasWatched(UUID customerId, UUID movieId);
}
