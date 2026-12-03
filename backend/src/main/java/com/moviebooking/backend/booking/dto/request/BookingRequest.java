package com.moviebooking.backend.booking.dto.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.Set;
import java.util.UUID;

public record BookingRequest(
        @NotNull(message = "Suất chiếu không được để trống") UUID showtimeId,
        @NotEmpty(message = "Phải chọn ít nhất một ghế")
        @Size(max = 8, message = "Mỗi đơn đặt tối đa 8 ghế") Set<@NotNull UUID> seatIds
) {}
