package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.request.CloseShiftRequest;
import com.moviebooking.backend.booking.dto.request.CounterSaleRequest;
import com.moviebooking.backend.booking.dto.request.OpenShiftRequest;
import com.moviebooking.backend.booking.dto.request.RefundRequest;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.CurrentShiftResponse;
import com.moviebooking.backend.booking.dto.response.ShiftResponse;
import com.moviebooking.backend.booking.service.BookingService;
import com.moviebooking.backend.booking.service.ShiftService;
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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/staff")
@RequiredArgsConstructor
public class StaffShiftController {

    private final ShiftService shiftService;
    private final BookingService bookingService;

    @GetMapping("/shift")
    public ApiResponse<CurrentShiftResponse> getCurrent(@AuthenticationPrincipal Jwt jwt) {
        return ApiResponse.<CurrentShiftResponse>builder().result(shiftService.getCurrent(staffId(jwt))).build();
    }

    @PostMapping("/shift")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CurrentShiftResponse> open(@AuthenticationPrincipal Jwt jwt,
                                                  @Valid @RequestBody OpenShiftRequest request) {
        return ApiResponse.<CurrentShiftResponse>builder().result(shiftService.open(staffId(jwt), request)).build();
    }

    @PostMapping("/shift/close")
    public ApiResponse<ShiftResponse> close(@AuthenticationPrincipal Jwt jwt,
                                            @Valid @RequestBody CloseShiftRequest request) {
        return ApiResponse.<ShiftResponse>builder().result(shiftService.close(staffId(jwt), request)).build();
    }

    @GetMapping("/shift/bookings")
    public ApiResponse<PageResponse<BookingResponse>> listSales(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam(defaultValue = "0") @Min(0) @Max(10000) int page,
            @RequestParam(defaultValue = "10") @Min(1) @Max(100) int size) {
        return ApiResponse.<PageResponse<BookingResponse>>builder()
                .result(bookingService.listSales(staffId(jwt), page, size)).build();
    }

    @PostMapping("/bookings")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<BookingResponse> sell(@AuthenticationPrincipal Jwt jwt,
                                             @Valid @RequestBody CounterSaleRequest request) {
        return ApiResponse.<BookingResponse>builder().result(bookingService.sell(staffId(jwt), request)).build();
    }

    @PostMapping("/bookings/{id}/cancel")
    public ApiResponse<BookingResponse> cancelSale(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder().result(bookingService.cancelSale(staffId(jwt), id)).build();
    }

    @PostMapping("/bookings/{id}/refund")
    public ApiResponse<BookingResponse> refund(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id,
                                               @Valid @RequestBody RefundRequest request) {
        return ApiResponse.<BookingResponse>builder()
                .result(bookingService.refundSale(staffId(jwt), id, request.reason())).build();
    }

    private static UUID staffId(Jwt jwt) {
        return UUID.fromString(jwt.getSubject());
    }
}
