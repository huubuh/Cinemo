package com.moviebooking.backend.booking.controller;

import com.moviebooking.backend.booking.dto.response.PromotionDetailResponse;
import com.moviebooking.backend.booking.dto.response.PromotionResponse;
import com.moviebooking.backend.booking.service.PromotionService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/promotions")
@RequiredArgsConstructor
public class PromotionController {

    private final PromotionService promotionService;

    @GetMapping
    public ApiResponse<List<PromotionResponse>> list() {
        return ApiResponse.<List<PromotionResponse>>builder().result(promotionService.listRunning()).build();
    }

    @GetMapping("/{id}")
    public ApiResponse<PromotionDetailResponse> getById(@PathVariable UUID id) {
        return ApiResponse.<PromotionDetailResponse>builder().result(promotionService.getRunning(id)).build();
    }
}
