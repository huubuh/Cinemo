package com.moviebooking.backend.booking.dto.request;

import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record CloseShiftRequest(
        @NotNull(message = "Tiền đếm được không được để trống")
        @PositiveOrZero(message = "Tiền đếm được không được âm")
        @Digits(integer = 12, fraction = 0, message = "Tiền đếm được không hợp lệ") BigDecimal closingCash,
        @Size(max = 5000, message = "Ghi chú tối đa 5000 ký tự") String report
) {
    public CloseShiftRequest {
        report = TextUtils.stripToNull(report);
    }
}
