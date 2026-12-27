package com.moviebooking.backend.movie.controller;

import com.moviebooking.backend.common.dto.response.ApiResponse;
import com.moviebooking.backend.movie.dto.request.ReviewRequest;
import com.moviebooking.backend.movie.dto.response.MovieReviewsResponse;
import com.moviebooking.backend.movie.dto.response.MyReviewResponse;
import com.moviebooking.backend.movie.service.ReviewService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/movies/{movieId}/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @GetMapping
    public ApiResponse<MovieReviewsResponse> list(@PathVariable UUID movieId,
            @RequestParam(defaultValue = "0") @Min(0) @Max(10000) int page,
            @RequestParam(defaultValue = "10") @Min(1) @Max(100) int size) {
        return ApiResponse.<MovieReviewsResponse>builder()
                .result(reviewService.listByMovie(movieId, page, size)).build();
    }

    @GetMapping("/me")
    public ApiResponse<MyReviewResponse> getMine(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID movieId) {
        return ApiResponse.<MyReviewResponse>builder()
                .result(reviewService.getMine(movieId, UUID.fromString(jwt.getSubject()))).build();
    }

    @PutMapping("/me")
    public ApiResponse<Void> save(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID movieId,
                                  @Valid @RequestBody ReviewRequest request) {
        reviewService.save(movieId, UUID.fromString(jwt.getSubject()), request);
        return ApiResponse.<Void>builder().build();
    }
}
