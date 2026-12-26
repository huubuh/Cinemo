package com.moviebooking.backend.booking.dto.request;

import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.*;
import jakarta.validation.groups.Default;
import org.hibernate.validator.constraints.URL;

public record GiftRequest(
        @NotBlank(message = "Tên quà không được để trống")
        @Size(max = 255, message = "Tên quà tối đa 255 ký tự") String name,
        @Size(max = 2000, message = "Mô tả tối đa 2000 ký tự") String description,
        @URL(protocol = "https", message = "URL ảnh phải dùng HTTPS")
        @Size(max = 1000, message = "URL ảnh tối đa 1000 ký tự") String imageUrl,
        @NotNull(message = "Số điểm không được để trống")
        @Positive(message = "Số điểm phải lớn hơn 0") Integer pointsRequired,
        @NotNull(message = "Số lượng không được để trống")
        @PositiveOrZero(message = "Số lượng không được âm") Integer stockQuantity,
        @NotNull(groups = Update.class, message = "Version không được để trống khi sửa quà")
        @PositiveOrZero Long version
) {
    public interface Update extends Default {}

    public GiftRequest {
        name = TextUtils.stripToNull(name);
        description = TextUtils.stripToNull(description);
        imageUrl = TextUtils.stripToNull(imageUrl);
    }
}
