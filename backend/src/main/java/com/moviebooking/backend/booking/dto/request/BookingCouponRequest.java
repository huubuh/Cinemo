package com.moviebooking.backend.booking.dto.request;

import jakarta.validation.constraints.Size;

// code trống: gỡ mã
public record BookingCouponRequest(@Size(max = 50, message = "Mã giảm giá tối đa 50 ký tự") String code) {

    public BookingCouponRequest {
        code = CouponRequest.normalizeCode(code);
    }
}
