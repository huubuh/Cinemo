package com.moviebooking.backend.auth.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

import java.util.UUID;

public record StaffCinemaRequest(
        @NotNull(message = "Rạp không được để trống") UUID cinemaId,
        @NotNull(message = "Version không được để trống") @PositiveOrZero Long version
) {}
