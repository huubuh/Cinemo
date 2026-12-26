package com.moviebooking.backend.auth.dto.request;

import com.moviebooking.backend.auth.util.EmailUtils;
import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.UUID;

public record CreateStaffRequest(
        @NotBlank(message = "Email không được để trống")
        @Email(message = "Email không hợp lệ")
        @Size(max = 254, message = "Email tối đa 254 ký tự") String email,
        @NotBlank(message = "Mật khẩu không được để trống")
        @Size(min = 8, max = 72, message = "Mật khẩu phải từ 8 đến 72 ký tự") String password,
        @NotBlank(message = "Họ tên không được để trống")
        @Size(max = 255, message = "Họ tên tối đa 255 ký tự") String fullName,
        @NotNull(message = "Rạp không được để trống") UUID cinemaId
) {
    public CreateStaffRequest {
        email = EmailUtils.normalize(email);
        fullName = TextUtils.stripToNull(fullName);
    }
}
