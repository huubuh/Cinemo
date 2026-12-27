package com.moviebooking.backend.movie.dto.request;

import com.moviebooking.backend.movie.model.enums.ReviewStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public record ReviewStatusRequest(
        @NotNull(message = "Trạng thái không được để trống") ReviewStatus status,
        @NotNull(message = "Version không được để trống") @PositiveOrZero Long version
) {}
