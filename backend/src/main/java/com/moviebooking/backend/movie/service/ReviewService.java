package com.moviebooking.backend.movie.service;

import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.movie.dto.request.ReviewRequest;
import com.moviebooking.backend.movie.dto.request.ReviewStatusRequest;
import com.moviebooking.backend.movie.dto.response.AdminReviewResponse;
import com.moviebooking.backend.movie.dto.response.MovieReviewsResponse;
import com.moviebooking.backend.movie.dto.response.MyReviewResponse;
import com.moviebooking.backend.movie.model.enums.ReviewStatus;

import java.util.UUID;

public interface ReviewService {

    MovieReviewsResponse listByMovie(UUID movieId, int page, int size);

    // null khi chưa đánh giá
    MyReviewResponse getMine(UUID movieId, UUID userId);

    void save(UUID movieId, UUID userId, ReviewRequest request);

    PageResponse<AdminReviewResponse> list(String q, ReviewStatus status, int page, int size);

    void setStatus(UUID id, ReviewStatusRequest request);
}
