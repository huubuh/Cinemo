package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.booking.model.enums.DiscountType;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record CouponResponse(UUID id, String code, UUID promotionId, DiscountType discountType,
                             BigDecimal discountValue, BigDecimal maxDiscountAmount, BigDecimal minOrderAmount,
                             Integer usageLimit, int usedCount, Integer perUserLimit,
                             Instant startsAt, Instant endsAt, boolean active, Long version) {}
