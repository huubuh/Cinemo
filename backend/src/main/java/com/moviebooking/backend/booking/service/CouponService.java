package com.moviebooking.backend.booking.service;

import com.moviebooking.backend.booking.dto.request.ActiveStatusRequest;
import com.moviebooking.backend.booking.dto.request.CouponRequest;
import com.moviebooking.backend.booking.dto.response.CouponResponse;

import java.util.List;
import java.util.UUID;

public interface CouponService {

    List<CouponResponse> list();

    CouponResponse create(CouponRequest request);

    CouponResponse update(UUID id, CouponRequest request);

    CouponResponse setStatus(UUID id, ActiveStatusRequest request);
}
