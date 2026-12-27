package com.moviebooking.backend.movie.dto.response;

import com.moviebooking.backend.movie.model.enums.ReviewStatus;

import java.time.Instant;
import java.util.UUID;

public record AdminReviewResponse(UUID id, String movieTitle, String authorName, String authorEmail, int rating,
                                  String comment, ReviewStatus status, Instant createdAt, Long version) {}
