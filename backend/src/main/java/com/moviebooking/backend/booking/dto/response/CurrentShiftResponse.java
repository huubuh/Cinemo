package com.moviebooking.backend.booking.dto.response;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

// Không có tiền bán, nhân viên phải đếm két trước
public record CurrentShiftResponse(UUID id, UUID cinemaId, Instant startsAt, BigDecimal openingCash) {}
