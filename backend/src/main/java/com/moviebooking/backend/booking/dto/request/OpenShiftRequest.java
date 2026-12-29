package com.moviebooking.backend.booking.dto.request;

import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;

public record OpenShiftRequest(
        @NotNull(message = "Tiền đầu ca không được để trống")
        @PositiveOrZero(message = "Tiền đầu ca không được âm")
        @Digits(integer = 12, fraction = 0, message = "Tiền đầu ca không hợp lệ") BigDecimal openingCash
) {}
