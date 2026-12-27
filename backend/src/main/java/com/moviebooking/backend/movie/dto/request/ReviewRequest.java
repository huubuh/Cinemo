package com.moviebooking.backend.movie.dto.request;

import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record ReviewRequest(
        @NotNull(message = "Chọn số sao") @Min(value = 1, message = "Chọn từ 1 đến 5 sao")
        @Max(value = 5, message = "Chọn từ 1 đến 5 sao") Integer rating,
        @Size(max = 1000, message = "Nhận xét tối đa 1000 ký tự") String comment
) {
    public ReviewRequest {
        comment = TextUtils.stripToNull(comment);
    }
}
