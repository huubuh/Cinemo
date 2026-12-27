package com.moviebooking.backend.movie.dto.response;

import com.moviebooking.backend.common.dto.response.PageResponse;

public record MovieReviewsResponse(Double averageRating, PageResponse<ReviewResponse> reviews) {}
