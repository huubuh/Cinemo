package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.GiftRequest;
import com.moviebooking.backend.booking.dto.response.GiftResponse;

import java.util.List;
import java.util.UUID;

public interface GiftService {

    List<GiftResponse> list();

    GiftResponse create(GiftRequest request);

    GiftResponse update(UUID id, GiftRequest request);

    GiftResponse setStatus(UUID id, ActiveStatusRequest request);
}
