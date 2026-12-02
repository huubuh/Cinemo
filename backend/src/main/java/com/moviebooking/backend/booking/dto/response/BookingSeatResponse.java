package com.moviebooking.backend.booking.dto.response;

import java.math.BigDecimal;
import java.util.UUID;

public record BookingSeatResponse(UUID seatId, String seatLabel, BigDecimal price) {}
