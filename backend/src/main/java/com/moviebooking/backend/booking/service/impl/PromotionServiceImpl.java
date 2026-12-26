package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.PromotionRequest;
import com.moviebooking.backend.booking.dto.response.PromotionDetailResponse;
import com.moviebooking.backend.booking.dto.response.PromotionResponse;
import com.moviebooking.backend.booking.mapper.PromotionMapper;
import com.moviebooking.backend.booking.model.Promotion;
import com.moviebooking.backend.booking.repository.CouponRepository;
import com.moviebooking.backend.booking.repository.PromotionRepository;
import com.moviebooking.backend.booking.service.PromotionService;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PromotionServiceImpl implements PromotionService {

    private final PromotionRepository promotionRepository;
    private final CouponRepository couponRepository;
    private final PromotionMapper promotionMapper;

    @Override
    public List<PromotionResponse> listRunning() {
        return promotionRepository.findRunning(Instant.now()).stream().map(promotionMapper::toResponse).toList();
    }

    @Override
    public PromotionDetailResponse getRunning(UUID id) {
        Instant now = Instant.now();
        Promotion promotion = promotionRepository.findRunningById(id, now)
                .orElseThrow(() -> new AppException(ErrorCode.PROMOTION_NOT_FOUND));
        return promotionMapper.toDetail(promotion, couponRepository.findUsable(id, now));
    }

    @Override
    public List<PromotionResponse> list() {
        return promotionRepository.findAll(Sort.by(Sort.Order.desc("startsAt"), Sort.Order.asc("id"))).stream()
                .map(promotionMapper::toResponse).toList();
    }

    @Override
    @Transactional
    public PromotionResponse create(PromotionRequest request) {
        validate(request);
        return promotionMapper.toResponse(promotionRepository.saveAndFlush(promotionMapper.toEntity(request)));
    }

    @Override
    @Transactional
    public PromotionResponse update(UUID id, PromotionRequest request) {
        Promotion promotion = find(id);
        promotion.checkVersion(request.version());
        validate(request);
        promotionMapper.update(request, promotion);
        promotionRepository.flush();
        return promotionMapper.toResponse(promotion);
    }

    @Override
    @Transactional
    public PromotionResponse setStatus(UUID id, ActiveStatusRequest request) {
        Promotion promotion = find(id);
        promotion.checkVersion(request.version());
        promotion.setActive(request.active());
        promotionRepository.flush();
        return promotionMapper.toResponse(promotion);
    }

    private static void validate(PromotionRequest request) {
        if (!request.endsAt().isAfter(request.startsAt())) {
            throw new AppException(ErrorCode.INVALID_PROMOTION_DATES);
        }
    }

    private Promotion find(UUID id) {
        return promotionRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROMOTION_NOT_FOUND));
    }
}
