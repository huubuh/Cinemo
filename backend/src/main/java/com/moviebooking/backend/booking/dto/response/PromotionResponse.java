package com.moviebooking.backend.booking.dto.response;

import java.time.Instant;
import java.util.UUID;

public record PromotionResponse(UUID id, String title, String description, String imageUrl,
                                Instant startsAt, Instant endsAt, boolean active, Long version) {}
