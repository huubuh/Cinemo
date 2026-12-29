package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.StockImportRequest;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.CheckInResponse;
import com.moviebooking.backend.booking.dto.response.FreeSeatsResponse;

import java.util.Collection;
import java.util.List;
import java.util.UUID;

public interface CounterService {

    CheckInResponse checkIn(UUID staffId, String code);

    // Nhận mã đơn, mã vé hoặc mã QR
    BookingResponse getOrder(UUID staffId, String code);

    List<FreeSeatsResponse> countFreeSeats(Collection<UUID> showtimeIds);

    BookingResponse deliverProducts(UUID staffId, UUID bookingId);

    void importStock(UUID staffId, StockImportRequest request);
}
