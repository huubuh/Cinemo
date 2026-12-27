package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.GiftRequest;
import com.moviebooking.backend.booking.dto.response.GiftRedemptionResponse;
import com.moviebooking.backend.booking.dto.response.GiftResponse;

import java.util.List;
import java.util.UUID;

public interface GiftService {

    List<GiftResponse> list();

    List<GiftResponse> listActive();

    GiftRedemptionResponse redeem(UUID id, UUID userId);

    List<GiftRedemptionResponse> listRedemptions(UUID userId);

    GiftResponse create(GiftRequest request);

    GiftResponse update(UUID id, GiftRequest request);

    GiftResponse setStatus(UUID id, ActiveStatusRequest request);
}
