package com.moviebooking.backend.showtime.dto.event;

import java.util.UUID;

// Phát khi hủy suất để booking nhả ghế đang giữ
public record ShowtimeCancelledEvent(UUID showtimeId) {}
