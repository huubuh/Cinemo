package com.moviebooking.backend.booking.dto.response;

import java.math.BigDecimal;
import java.util.UUID;

public record BookingProductResponse(UUID productId, String name, int quantity, BigDecimal unitPrice) {}
