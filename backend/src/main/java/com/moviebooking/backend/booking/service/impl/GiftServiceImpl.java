package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.GiftRequest;
import com.moviebooking.backend.booking.dto.response.GiftResponse;
import com.moviebooking.backend.booking.mapper.GiftMapper;
import com.moviebooking.backend.booking.model.Gift;
import com.moviebooking.backend.booking.repository.GiftRepository;
import com.moviebooking.backend.booking.service.GiftService;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class GiftServiceImpl implements GiftService {

    private final GiftRepository giftRepository;
    private final GiftMapper giftMapper;

    @Override
    public List<GiftResponse> list() {
        return giftRepository.findAll(Sort.by("pointsRequired", "name", "id")).stream()
                .map(giftMapper::toResponse).toList();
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
