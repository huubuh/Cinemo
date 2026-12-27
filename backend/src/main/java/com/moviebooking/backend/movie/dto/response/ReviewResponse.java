package com.moviebooking.backend.movie.dto.response;

import java.time.Instant;
import java.util.UUID;

public record ReviewResponse(UUID id, String authorName, int rating, String comment, Instant createdAt) {}
