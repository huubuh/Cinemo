package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.auth.service.UserService;
import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.GiftRequest;
import com.moviebooking.backend.booking.dto.response.GiftRedemptionResponse;
import com.moviebooking.backend.booking.dto.response.GiftResponse;
import com.moviebooking.backend.booking.mapper.GiftMapper;
import com.moviebooking.backend.booking.model.Gift;
import com.moviebooking.backend.booking.model.GiftRedemption;
import com.moviebooking.backend.booking.model.enums.GiftRedemptionStatus;
import com.moviebooking.backend.booking.repository.GiftRedemptionRepository;
import com.moviebooking.backend.booking.repository.GiftRepository;
import com.moviebooking.backend.booking.service.GiftService;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import com.moviebooking.backend.common.util.TextUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class GiftServiceImpl implements GiftService {

    private static final Sort CHEAPEST_FIRST = Sort.by("pointsRequired", "name", "id");

    private final GiftRepository giftRepository;
    private final GiftRedemptionRepository giftRedemptionRepository;
    private final UserService userService;
    private final GiftMapper giftMapper;

    @Override
    public List<GiftResponse> list() {
        return giftRepository.findAll(CHEAPEST_FIRST).stream()
                .map(giftMapper::toResponse).toList();
    }

    @Override
    public List<GiftResponse> listActive() {
        return giftRepository.findAllByActiveTrue(CHEAPEST_FIRST).stream()
                .map(giftMapper::toResponse).toList();
    }

    @Override
    @Transactional
    public GiftRedemptionResponse redeem(UUID id, UUID userId) {
        Gift gift = giftRepository.findForUpdate(id)
                .orElseThrow(() -> new AppException(ErrorCode.GIFT_NOT_FOUND));
        if (!gift.isActive() || gift.getStockQuantity() == 0) {
            throw new AppException(ErrorCode.GIFT_UNAVAILABLE);
        }
        userService.changePoints(userId, -gift.getPointsRequired());
        gift.setStockQuantity(gift.getStockQuantity() - 1);
        GiftRedemption redemption = new GiftRedemption();
        redemption.setCode("QT" + TextUtils.randomCode(10));
        redemption.setUserId(userId);
        redemption.setGift(gift);
        redemption.setQuantity(1);
        redemption.setPointsSpent(gift.getPointsRequired());
        return giftMapper.toRedemptionResponse(giftRedemptionRepository.save(redemption));
    }

    @Override
    public List<GiftRedemptionResponse> listRedemptions(UUID userId) {
        return giftRedemptionRepository.findAllByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(giftMapper::toRedemptionResponse).toList();
    }

    @Override
    public GiftRedemptionResponse getRedemption(String code) {
        return giftRedemptionRepository.findByCode(code.strip().toUpperCase(Locale.ROOT))
                .map(giftMapper::toRedemptionResponse)
                .orElseThrow(() -> new AppException(ErrorCode.REDEMPTION_NOT_FOUND));
    }

    @Override
    @Transactional
    public GiftRedemptionResponse deliver(UUID redemptionId, UUID staffId) {
        GiftRedemption redemption = giftRedemptionRepository.findForUpdate(redemptionId)
                .orElseThrow(() -> new AppException(ErrorCode.REDEMPTION_NOT_FOUND));
        if (redemption.getStatus() != GiftRedemptionStatus.PENDING) {
            throw new AppException(ErrorCode.REDEMPTION_NOT_PENDING);
        }
        redemption.setStatus(GiftRedemptionStatus.FULFILLED);
        redemption.setFulfilledById(staffId);
        redemption.setFulfilledAt(Instant.now());
        return giftMapper.toRedemptionResponse(redemption);
    }

    @Override
    @Transactional
    public GiftResponse create(GiftRequest request) {
        return giftMapper.toResponse(giftRepository.saveAndFlush(giftMapper.toEntity(request)));
    }

    @Override
    @Transactional
    public GiftResponse update(UUID id, GiftRequest request) {
        Gift gift = find(id);
        gift.checkVersion(request.version());
        giftMapper.update(request, gift);
        giftRepository.flush();
        return giftMapper.toResponse(gift);
    }

    @Override
    @Transactional
    public GiftResponse setStatus(UUID id, ActiveStatusRequest request) {
        Gift gift = find(id);
        gift.checkVersion(request.version());
        gift.setActive(request.active());
        giftRepository.flush();
        return giftMapper.toResponse(gift);
    }

    private Gift find(UUID id) {
        return giftRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.GIFT_NOT_FOUND));
    }
}
