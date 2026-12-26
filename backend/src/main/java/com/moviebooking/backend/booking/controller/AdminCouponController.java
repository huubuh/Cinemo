package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.CouponRequest;
import com.moviebooking.backend.booking.dto.response.CouponResponse;
import com.moviebooking.backend.booking.service.CouponService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/admin/coupons")
@RequiredArgsConstructor
public class AdminCouponController {

    private final CouponService couponService;

    @GetMapping
    public ApiResponse<List<CouponResponse>> list() {
        return ApiResponse.<List<CouponResponse>>builder().result(couponService.list()).build();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CouponResponse> create(@Valid @RequestBody CouponRequest request) {
        return ApiResponse.<CouponResponse>builder().result(couponService.create(request)).build();
    }

    @PutMapping("/{id}")
    public ApiResponse<CouponResponse> update(@PathVariable UUID id,
            @Validated(CouponRequest.Update.class) @RequestBody CouponRequest request) {
        return ApiResponse.<CouponResponse>builder().result(couponService.update(id, request)).build();
    }

    @PatchMapping("/{id}/status")
    public ApiResponse<CouponResponse> setStatus(@PathVariable UUID id,
            @Valid @RequestBody ActiveStatusRequest request) {
        return ApiResponse.<CouponResponse>builder().result(couponService.setStatus(id, request)).build();
    }
}
