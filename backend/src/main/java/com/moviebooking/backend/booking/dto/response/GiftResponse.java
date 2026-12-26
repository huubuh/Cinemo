package com.moviebooking.backend.booking.dto.response;

import java.util.UUID;

public record GiftResponse(UUID id, String name, String description, String imageUrl, int pointsRequired,
                           int stockQuantity, boolean active, Long version) {}
