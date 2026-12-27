package com.moviebooking.backend.auth.dto.request;

import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record ProfileRequest(
        @NotBlank(message = "Họ tên không được để trống")
        @Size(max = 255, message = "Họ tên tối đa 255 ký tự") String fullName,
        @Pattern(regexp = "0\\d{9}", message = "Số điện thoại gồm 10 chữ số, bắt đầu bằng 0") String phone
) {
    public ProfileRequest {
        fullName = TextUtils.stripToNull(fullName);
        phone = TextUtils.stripToNull(phone);
    }
}
