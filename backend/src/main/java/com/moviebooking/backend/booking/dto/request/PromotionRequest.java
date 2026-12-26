package com.moviebooking.backend.booking.dto.request;

import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.*;
import jakarta.validation.groups.Default;
import org.hibernate.validator.constraints.URL;

import java.time.Instant;

public record PromotionRequest(
        @NotBlank(message = "Tiêu đề không được để trống")
        @Size(max = 255, message = "Tiêu đề tối đa 255 ký tự") String title,
        @Size(max = 5000, message = "Nội dung tối đa 5000 ký tự") String description,
        @URL(protocol = "https", message = "URL ảnh phải dùng HTTPS")
        @Size(max = 1000, message = "URL ảnh tối đa 1000 ký tự") String imageUrl,
        @NotNull(message = "Thời gian bắt đầu không được để trống") Instant startsAt,
        @NotNull(message = "Thời gian kết thúc không được để trống") Instant endsAt,
        @NotNull(groups = Update.class, message = "Version không được để trống khi sửa ưu đãi")
        @PositiveOrZero Long version
) {
    public interface Update extends Default {}

    public PromotionRequest {
        title = TextUtils.stripToNull(title);
        description = TextUtils.stripToNull(description);
        imageUrl = TextUtils.stripToNull(imageUrl);
    }
}
