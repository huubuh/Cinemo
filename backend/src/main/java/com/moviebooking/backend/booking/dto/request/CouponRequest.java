package com.moviebooking.backend.booking.dto.request;

import com.moviebooking.backend.booking.model.enums.DiscountType;
import com.moviebooking.backend.common.util.TextUtils;
import jakarta.validation.constraints.*;
import jakarta.validation.groups.Default;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.Locale;
import java.util.UUID;

public record CouponRequest(
        @NotBlank(message = "Mã không được để trống")
        @Pattern(regexp = "[A-Z0-9]{3,50}", message = "Mã gồm 3 đến 50 chữ cái không dấu hoặc số") String code,
        // null: không công khai
        UUID promotionId,
        @NotNull(message = "Kiểu giảm không được để trống") DiscountType discountType,
        @NotNull(message = "Mức giảm không được để trống")
        @Positive(message = "Mức giảm phải lớn hơn 0")
        @Digits(integer = 12, fraction = 0, message = "Mức giảm phải là số nguyên") BigDecimal discountValue,
        @Positive(message = "Mức giảm tối đa phải lớn hơn 0")
        @Digits(integer = 12, fraction = 0, message = "Mức giảm tối đa phải là số nguyên") BigDecimal maxDiscountAmount,
        @NotNull(message = "Đơn tối thiểu không được để trống")
        @PositiveOrZero(message = "Đơn tối thiểu không được âm")
        @Digits(integer = 12, fraction = 0, message = "Đơn tối thiểu phải là số nguyên") BigDecimal minOrderAmount,
        @Positive(message = "Tổng lượt dùng phải lớn hơn 0") Integer usageLimit,
        @Positive(message = "Số lượt mỗi khách phải lớn hơn 0") Integer perUserLimit,
        @NotNull(message = "Thời gian bắt đầu không được để trống") Instant startsAt,
        @NotNull(message = "Thời gian kết thúc không được để trống") Instant endsAt,
        @NotNull(groups = Update.class, message = "Version không được để trống khi sửa mã")
        @PositiveOrZero Long version
) {
    public interface Update extends Default {}

    public CouponRequest {
        code = normalizeCode(code);
        if (discountType == DiscountType.FIXED_AMOUNT) {
            maxDiscountAmount = null;
        }
    }

    static String normalizeCode(String code) {
        String stripped = TextUtils.stripToNull(code);
        return stripped == null ? null : stripped.toUpperCase(Locale.ROOT);
    }
}
