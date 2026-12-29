package com.moviebooking.backend.booking.dto.request;

import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.Size;

public record RefundRequest(@Size(max = 500, message = "Lý do tối đa 500 ký tự") String reason) {
    public RefundRequest {
        reason = TextUtils.stripToNull(reason);
    }
}
