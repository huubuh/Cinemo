package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.booking.model.enums.DiscountType;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public record PromotionDetailResponse(UUID id, String title, String description, String imageUrl,
                                      Instant startsAt, Instant endsAt, List<Offer> coupons) {

    public record Offer(String code, DiscountType discountType, BigDecimal discountValue,
                        BigDecimal maxDiscountAmount, BigDecimal minOrderAmount, Integer perUserLimit,
                        Instant endsAt) {}
}
