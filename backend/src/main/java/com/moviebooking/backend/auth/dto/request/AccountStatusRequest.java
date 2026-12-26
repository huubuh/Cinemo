package com.moviebooking.backend.auth.dto.request;

import com.moviebooking.backend.auth.model.enums.AccountStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public record AccountStatusRequest(
        @NotNull(message = "Trạng thái không được để trống") AccountStatus status,
        @NotNull(message = "Version không được để trống") @PositiveOrZero Long version
) {}
