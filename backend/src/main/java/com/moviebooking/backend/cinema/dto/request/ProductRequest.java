package com.moviebooking.backend.cinema.dto.request;

import com.moviebooking.backend.cinema.model.enums.ProductType;
import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.*;
import jakarta.validation.groups.Default;
import org.hibernate.validator.constraints.URL;

import java.math.BigDecimal;

public record ProductRequest(
        @NotBlank(message = "Tên sản phẩm không được để trống")
        @Size(max = 255, message = "Tên sản phẩm tối đa 255 ký tự") String name,
        @Size(max = 2000, message = "Mô tả tối đa 2000 ký tự") String description,
        @NotNull(message = "Loại sản phẩm không được để trống") ProductType type,
        @NotNull(message = "Giá không được để trống")
        @Positive(message = "Giá phải lớn hơn 0")
        @Digits(integer = 12, fraction = 2, message = "Giá không hợp lệ") BigDecimal price,
        @URL(protocol = "https", message = "URL ảnh phải dùng HTTPS")
        @Size(max = 1000, message = "URL ảnh tối đa 1000 ký tự") String imageUrl,
        @NotNull(groups = Update.class, message = "Version không được để trống khi sửa sản phẩm")
        @PositiveOrZero Long version
) {
    public interface Update extends Default {}

    public ProductRequest {
        name = TextUtils.stripToNull(name);
        description = TextUtils.stripToNull(description);
        imageUrl = TextUtils.stripToNull(imageUrl);
    }
}
