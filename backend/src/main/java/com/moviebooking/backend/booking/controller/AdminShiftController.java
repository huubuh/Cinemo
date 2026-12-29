package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.response.ShiftRefundResponse;
import com.moviebooking.backend.booking.dto.response.ShiftResponse;
import com.moviebooking.backend.booking.service.ShiftService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import com.moviebooking.backend.common.dto.response.PageResponse;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/admin/shifts")
@RequiredArgsConstructor
public class AdminShiftController {

    private final ShiftService shiftService;

    @GetMapping
    public ApiResponse<PageResponse<ShiftResponse>> list(
            @RequestParam(required = false) UUID cinemaId,
            @RequestParam(defaultValue = "0") @Min(0) @Max(10000) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size) {
        return ApiResponse.<PageResponse<ShiftResponse>>builder()
                .result(shiftService.list(cinemaId, page, size)).build();
    }

    @GetMapping("/{id}/refunds")
    public ApiResponse<List<ShiftRefundResponse>> listRefunds(@PathVariable UUID id) {
        return ApiResponse.<List<ShiftRefundResponse>>builder().result(shiftService.listRefunds(id)).build();
    }
}
