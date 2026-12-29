package com.moviebooking.backend.booking.dto.request;

import jakarta.validation.constraints.NotBlank;

public record CheckInRequest(@NotBlank(message = "Mã vé không được để trống") String code) {}
