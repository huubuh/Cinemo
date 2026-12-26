package com.moviebooking.backend.cinema.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public record CinemaProductRequest(
        @NotNull(message = "Số lượng tồn không được để trống")
        @PositiveOrZero(message = "Số lượng tồn không được âm") Integer stockQuantity,
        @NotNull(message = "Trạng thái bán không được để trống") Boolean active,
        // Trống khi thêm mới
        @PositiveOrZero Long version
) {}
