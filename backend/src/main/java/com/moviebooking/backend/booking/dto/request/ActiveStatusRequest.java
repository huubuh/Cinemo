package com.moviebooking.backend.booking.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public record ActiveStatusRequest(
        @NotNull(message = "Trạng thái không được để trống") Boolean active,
        @NotNull(message = "Version không được để trống") @PositiveOrZero Long version
) {}
