package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.GiftRequest;
import com.moviebooking.backend.booking.dto.response.GiftResponse;
import com.moviebooking.backend.booking.service.GiftService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/admin/gifts")
@RequiredArgsConstructor
public class AdminGiftController {

    private final GiftService giftService;

    @GetMapping
    public ApiResponse<List<GiftResponse>> list() {
        return ApiResponse.<List<GiftResponse>>builder().result(giftService.list()).build();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<GiftResponse> create(@Valid @RequestBody GiftRequest request) {
        return ApiResponse.<GiftResponse>builder().result(giftService.create(request)).build();
    }

    @PutMapping("/{id}")
    public ApiResponse<GiftResponse> update(@PathVariable UUID id,
            @Validated(GiftRequest.Update.class) @RequestBody GiftRequest request) {
        return ApiResponse.<GiftResponse>builder().result(giftService.update(id, request)).build();
    }

    @PatchMapping("/{id}/status")
    public ApiResponse<GiftResponse> setStatus(@PathVariable UUID id,
            @Valid @RequestBody ActiveStatusRequest request) {
        return ApiResponse.<GiftResponse>builder().result(giftService.setStatus(id, request)).build();
    }
}
