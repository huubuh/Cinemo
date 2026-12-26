package com.moviebooking.backend.cinema.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public record ProductStatusRequest(
        @NotNull(message = "Trạng thái bán không được để trống") Boolean active,
        @NotNull(message = "Version không được để trống") @PositiveOrZero Long version
) {}
