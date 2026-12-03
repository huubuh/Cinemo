package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.service.BookingService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/admin/bookings")
@RequiredArgsConstructor
public class AdminBookingController {

    private final BookingService bookingService;

    @GetMapping("/{id}")
    public ApiResponse<BookingResponse> getById(@PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder().result(bookingService.getById(id)).build();
    }

    // Tạm xác nhận tay cho đến khi có module payment
    @PostMapping("/{id}/confirm")
    public ApiResponse<BookingResponse> confirm(@PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder().result(bookingService.confirm(id)).build();
    }
}
