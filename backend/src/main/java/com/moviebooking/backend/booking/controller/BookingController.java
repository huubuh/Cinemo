package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.request.BookingCouponRequest;
import com.moviebooking.backend.booking.dto.request.BookingProductsRequest;
import com.moviebooking.backend.booking.dto.request.BookingRequest;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.service.BookingService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import com.moviebooking.backend.common.dto.response.PageResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<BookingResponse> create(@AuthenticationPrincipal Jwt jwt,
                                               @Valid @RequestBody BookingRequest request) {
        return ApiResponse.<BookingResponse>builder()
                .result(bookingService.create(userId(jwt), request)).build();
    }

    @GetMapping("/me")
    public ApiResponse<PageResponse<BookingResponse>> listMine(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam(defaultValue = "true") boolean upcoming,
            @RequestParam(defaultValue = "0") @Min(0) @Max(10000) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size) {
        return ApiResponse.<PageResponse<BookingResponse>>builder()
                .result(bookingService.listMine(userId(jwt), upcoming, page, size)).build();
    }

    @GetMapping("/me/watched")
    public ApiResponse<Boolean> hasWatched(@AuthenticationPrincipal Jwt jwt, @RequestParam UUID movieId) {
        return ApiResponse.<Boolean>builder().result(bookingService.hasWatched(userId(jwt), movieId)).build();
    }

    @GetMapping("/{id}")
    public ApiResponse<BookingResponse> getById(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder().result(bookingService.getMine(id, userId(jwt))).build();
    }

    @PutMapping("/{id}/products")
    public ApiResponse<BookingResponse> setProducts(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id,
                                                    @Valid @RequestBody BookingProductsRequest request) {
        return ApiResponse.<BookingResponse>builder()
                .result(bookingService.setProducts(id, userId(jwt), request)).build();
    }

    @PutMapping("/{id}/coupon")
    public ApiResponse<BookingResponse> setCoupon(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id,
                                                  @Valid @RequestBody BookingCouponRequest request) {
        return ApiResponse.<BookingResponse>builder()
                .result(bookingService.setCoupon(id, userId(jwt), request)).build();
    }

    @PostMapping("/{id}/confirm")
    public ApiResponse<BookingResponse> confirmFree(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder().result(bookingService.confirmFree(id, userId(jwt))).build();
    }

    @PostMapping("/{id}/cancel")
    public ApiResponse<BookingResponse> cancel(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder().result(bookingService.cancel(id, userId(jwt))).build();
    }

    private static UUID userId(Jwt jwt) {
        return UUID.fromString(jwt.getSubject());
    }
}
