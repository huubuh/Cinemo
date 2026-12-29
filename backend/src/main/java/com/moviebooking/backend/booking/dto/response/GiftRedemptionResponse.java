package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.booking.model.enums.GiftRedemptionStatus;

import java.time.Instant;
import java.util.UUID;

public record GiftRedemptionResponse(UUID id, String code, String giftName, String giftImageUrl, int pointsSpent,
                                     GiftRedemptionStatus status, Instant createdAt) {}
