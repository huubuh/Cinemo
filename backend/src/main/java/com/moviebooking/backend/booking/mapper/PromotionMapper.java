package com.moviebooking.backend.booking.mapper;

import com.moviebooking.backend.booking.dto.request.CouponRequest;
import com.moviebooking.backend.booking.dto.request.PromotionRequest;
import com.moviebooking.backend.booking.dto.response.CouponResponse;
import com.moviebooking.backend.booking.dto.response.PromotionDetailResponse;
import com.moviebooking.backend.booking.dto.response.PromotionResponse;
import com.moviebooking.backend.booking.model.Coupon;
import com.moviebooking.backend.booking.model.Promotion;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.ReportingPolicy;

import java.util.List;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface PromotionMapper {

    PromotionResponse toResponse(Promotion promotion);

    PromotionDetailResponse toDetail(Promotion promotion, List<Coupon> coupons);

    @Mapping(target = "promotionId", source = "promotion.id")
    CouponResponse toResponse(Coupon coupon);

    Promotion toEntity(PromotionRequest request);

    Coupon toEntity(CouponRequest request);

    void update(PromotionRequest request, @MappingTarget Promotion promotion);

    void update(CouponRequest request, @MappingTarget Coupon coupon);
}
