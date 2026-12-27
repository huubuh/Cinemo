package com.moviebooking.backend.movie.controller;

import com.moviebooking.backend.common.dto.response.ApiResponse;
import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.movie.dto.request.ReviewStatusRequest;
import com.moviebooking.backend.movie.dto.response.AdminReviewResponse;
import com.moviebooking.backend.movie.model.enums.ReviewStatus;
import com.moviebooking.backend.movie.service.ReviewService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/admin/reviews")
@RequiredArgsConstructor
public class AdminReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public ApiResponse<PageResponse<AdminReviewResponse>> list(
            @RequestParam(required = false) @Size(max = 255) String q,
            @RequestParam(required = false) ReviewStatus status,
            @RequestParam(defaultValue = "0") @Min(0) @Max(10000) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size) {
        return ApiResponse.<PageResponse<AdminReviewResponse>>builder()
                .result(reviewService.list(q, status, page, size)).build();
    }

    @PatchMapping("/{id}/status")
    public ApiResponse<Void> setStatus(@PathVariable UUID id,
            @Valid @RequestBody ReviewStatusRequest request) {
        reviewService.setStatus(id, request);
        return ApiResponse.<Void>builder().build();
    }
}
