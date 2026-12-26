package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.CouponRequest;
import com.moviebooking.backend.booking.dto.response.CouponResponse;
import com.moviebooking.backend.booking.mapper.PromotionMapper;
import com.moviebooking.backend.booking.model.Coupon;
import com.moviebooking.backend.booking.model.Promotion;
import com.moviebooking.backend.booking.model.enums.DiscountType;
import com.moviebooking.backend.booking.repository.CouponRepository;
import com.moviebooking.backend.booking.repository.PromotionRepository;
import com.moviebooking.backend.booking.service.CouponService;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import com.moviebooking.backend.common.util.DbUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CouponServiceImpl implements CouponService {

    private final CouponRepository couponRepository;
    private final PromotionRepository promotionRepository;
    private final PromotionMapper promotionMapper;

    @Override
    public List<CouponResponse> list() {
        return couponRepository.findAll(Sort.by(Sort.Order.desc("startsAt"), Sort.Order.asc("code"))).stream()
                .map(promotionMapper::toResponse).toList();
    }

    @Override
    @Transactional
    public CouponResponse create(CouponRequest request) {
        validate(request);
        return save(promotionMapper.toEntity(request), request.promotionId());
    }

    @Override
    @Transactional
    public CouponResponse update(UUID id, CouponRequest request) {
        Coupon coupon = find(id);
        coupon.checkVersion(request.version());
        validate(request);
        if (coupon.getUsedCount() > 0 && changesDiscount(coupon, request)) {
            throw new AppException(ErrorCode.COUPON_IN_USE);
        }
        if (request.usageLimit() != null && request.usageLimit() < coupon.getUsedCount()) {
            throw new AppException(ErrorCode.INVALID_USAGE_LIMIT);
        }
        promotionMapper.update(request, coupon);
        return save(coupon, request.promotionId());
    }

    @Override
    @Transactional
    public CouponResponse setStatus(UUID id, ActiveStatusRequest request) {
        Coupon coupon = find(id);
        coupon.checkVersion(request.version());
        coupon.setActive(request.active());
        couponRepository.flush();
        return promotionMapper.toResponse(coupon);
    }

    private static void validate(CouponRequest request) {
        if (!request.endsAt().isAfter(request.startsAt())) {
            throw new AppException(ErrorCode.INVALID_PROMOTION_DATES);
        }
        if (request.discountType() == DiscountType.PERCENTAGE
                && request.discountValue().compareTo(BigDecimal.valueOf(100)) > 0) {
            throw new AppException(ErrorCode.INVALID_PERCENTAGE);
        }
    }

    private static boolean changesDiscount(Coupon coupon, CouponRequest request) {
        return !coupon.getCode().equals(request.code())
                || coupon.getDiscountType() != request.discountType()
                || !sameAmount(coupon.getDiscountValue(), request.discountValue())
                || !sameAmount(coupon.getMaxDiscountAmount(), request.maxDiscountAmount());
    }

    // 10.00 = 10
    private static boolean sameAmount(BigDecimal a, BigDecimal b) {
        return a == null || b == null ? a == b : a.compareTo(b) == 0;
    }

    private CouponResponse save(Coupon coupon, UUID promotionId) {
        coupon.setPromotion(promotionId == null ? null : findPromotion(promotionId));
        try {
            return promotionMapper.toResponse(couponRepository.saveAndFlush(coupon));
        } catch (DataIntegrityViolationException e) {
            if (DbUtils.isUniqueViolation(e)) {
                throw new AppException(ErrorCode.COUPON_EXISTED);
            }
            throw e;
        }
    }

    private Coupon find(UUID id) {
        return couponRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.COUPON_NOT_FOUND));
    }

    private Promotion findPromotion(UUID id) {
        return promotionRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROMOTION_NOT_FOUND));
    }
}
