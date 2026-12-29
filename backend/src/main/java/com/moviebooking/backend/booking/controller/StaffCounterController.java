package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.request.CheckInRequest;
import com.moviebooking.backend.booking.dto.request.StockImportRequest;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.CheckInResponse;
import com.moviebooking.backend.booking.dto.response.FreeSeatsResponse;
import com.moviebooking.backend.booking.dto.response.GiftRedemptionResponse;
import com.moviebooking.backend.booking.service.CounterService;
import com.moviebooking.backend.booking.service.GiftService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/staff")
@RequiredArgsConstructor
public class StaffCounterController {

    private final CounterService counterService;
    private final GiftService giftService;

    @PostMapping("/tickets/check-in")
    public ApiResponse<CheckInResponse> checkIn(@AuthenticationPrincipal Jwt jwt,
                                                @Valid @RequestBody CheckInRequest request) {
        return ApiResponse.<CheckInResponse>builder()
                .result(counterService.checkIn(staffId(jwt), request.code())).build();
    }

    @GetMapping("/bookings")
    public ApiResponse<BookingResponse> getOrder(@AuthenticationPrincipal Jwt jwt, @RequestParam String code) {
        return ApiResponse.<BookingResponse>builder().result(counterService.getOrder(staffId(jwt), code)).build();
    }

    @GetMapping("/showtimes/free-seats")
    public ApiResponse<List<FreeSeatsResponse>> countFreeSeats(@RequestParam @Size(max = 200) List<UUID> ids) {
        return ApiResponse.<List<FreeSeatsResponse>>builder().result(counterService.countFreeSeats(ids)).build();
    }

    @PostMapping("/bookings/{id}/delivery")
    public ApiResponse<BookingResponse> deliverProducts(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder()
                .result(counterService.deliverProducts(staffId(jwt), id)).build();
    }

    @PostMapping("/stock")
    public ApiResponse<Void> importStock(@AuthenticationPrincipal Jwt jwt,
                                         @Valid @RequestBody StockImportRequest request) {
        counterService.importStock(staffId(jwt), request);
        return ApiResponse.<Void>builder().build();
    }

    @GetMapping("/redemptions")
    public ApiResponse<GiftRedemptionResponse> getRedemption(@RequestParam String code) {
        return ApiResponse.<GiftRedemptionResponse>builder().result(giftService.getRedemption(code)).build();
    }

    @PostMapping("/redemptions/{id}/delivery")
    public ApiResponse<GiftRedemptionResponse> deliverGift(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return ApiResponse.<GiftRedemptionResponse>builder().result(giftService.deliver(id, staffId(jwt))).build();
    }

    private static UUID staffId(Jwt jwt) {
        return UUID.fromString(jwt.getSubject());
    }
}
