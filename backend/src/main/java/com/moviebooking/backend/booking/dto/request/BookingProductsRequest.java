package com.moviebooking.backend.booking.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.Map;
import java.util.UUID;

public record BookingProductsRequest(
        @NotNull(message = "Danh sách món không được để trống")
        @Size(max = 20, message = "Mỗi đơn tối đa 20 món khác nhau")
        Map<UUID, @NotNull(message = "Số lượng không được để trống")
                @Min(value = 1, message = "Số lượng phải lớn hơn 0")
                @Max(value = 10, message = "Mỗi món tối đa 10 phần") Integer> products
) {}
