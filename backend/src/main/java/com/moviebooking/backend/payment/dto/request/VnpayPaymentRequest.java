package com.moviebooking.backend.payment.dto.request;

import jakarta.validation.constraints.NotNull;

import java.util.UUID;

public record VnpayPaymentRequest(
        @NotNull(message = "Vui lòng chọn đơn cần thanh toán")
        UUID bookingId
) {}
