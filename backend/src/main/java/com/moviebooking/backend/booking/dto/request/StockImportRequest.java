package com.moviebooking.backend.booking.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.Map;
import java.util.UUID;

public record StockImportRequest(
        @NotEmpty(message = "Danh sách món không được để trống")
        Map<UUID, @NotNull(message = "Số lượng không được để trống")
                @Min(value = 1, message = "Số lượng phải lớn hơn 0")
                @Max(value = 10000, message = "Mỗi lần nhập tối đa 10000 phần") Integer> products
) {}
