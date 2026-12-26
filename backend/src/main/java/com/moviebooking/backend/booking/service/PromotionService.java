package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.PromotionRequest;
import com.moviebooking.backend.booking.dto.response.PromotionDetailResponse;
import com.moviebooking.backend.booking.dto.response.PromotionResponse;

import java.util.List;
import java.util.UUID;

public interface PromotionService {

    List<PromotionResponse> listRunning();

    PromotionDetailResponse getRunning(UUID id);

    List<PromotionResponse> list();

    PromotionResponse create(PromotionRequest request);

    PromotionResponse update(UUID id, PromotionRequest request);

    PromotionResponse setStatus(UUID id, ActiveStatusRequest request);
}
