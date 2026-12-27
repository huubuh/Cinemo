package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.response.GiftRedemptionResponse;
import com.moviebooking.backend.booking.dto.response.GiftResponse;
import com.moviebooking.backend.booking.service.GiftService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/gifts")
@RequiredArgsConstructor
public class GiftController {

    private final GiftService giftService;

    @GetMapping
    public ApiResponse<List<GiftResponse>> list() {
        return ApiResponse.<List<GiftResponse>>builder().result(giftService.listActive()).build();
    }

    @PostMapping("/{id}/redemptions")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<GiftRedemptionResponse> redeem(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID id) {
        return ApiResponse.<GiftRedemptionResponse>builder()
                .result(giftService.redeem(id, UUID.fromString(jwt.getSubject()))).build();
    }

    @GetMapping("/redemptions/me")
    public ApiResponse<List<GiftRedemptionResponse>> listMine(@AuthenticationPrincipal Jwt jwt) {
        return ApiResponse.<List<GiftRedemptionResponse>>builder()
                .result(giftService.listRedemptions(UUID.fromString(jwt.getSubject()))).build();
    }
}
