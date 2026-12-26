package com.moviebooking.backend.cinema.dto.response;

import java.util.UUID;

public record CinemaProductResponse(UUID productId, int stockQuantity, boolean active, Long version) {}
