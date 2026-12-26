package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.PromotionRequest;
import com.moviebooking.backend.booking.dto.response.PromotionResponse;
import com.moviebooking.backend.booking.service.PromotionService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/admin/promotions")
@RequiredArgsConstructor
public class AdminPromotionController {

    private final PromotionService promotionService;

    @GetMapping
    public ApiResponse<List<PromotionResponse>> list() {
        return ApiResponse.<List<PromotionResponse>>builder().result(promotionService.list()).build();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PromotionResponse> create(@Valid @RequestBody PromotionRequest request) {
        return ApiResponse.<PromotionResponse>builder().result(promotionService.create(request)).build();
    }

    @PutMapping("/{id}")
    public ApiResponse<PromotionResponse> update(@PathVariable UUID id,
            @Validated(PromotionRequest.Update.class) @RequestBody PromotionRequest request) {
        return ApiResponse.<PromotionResponse>builder().result(promotionService.update(id, request)).build();
    }

    @PatchMapping("/{id}/status")
    public ApiResponse<PromotionResponse> setStatus(@PathVariable UUID id,
            @Valid @RequestBody ActiveStatusRequest request) {
        return ApiResponse.<PromotionResponse>builder().result(promotionService.setStatus(id, request)).build();
    }
}
