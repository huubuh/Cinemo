package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.response.SeatMapResponse;
import com.moviebooking.backend.booking.service.BookingService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
public class SeatMapController {

    private final BookingService bookingService;

    @GetMapping("/showtimes/{id}/seats")
    public ApiResponse<SeatMapResponse> getSeatMap(@PathVariable UUID id) {
        return ApiResponse.<SeatMapResponse>builder().result(bookingService.getSeatMap(id)).build();
    }
}
