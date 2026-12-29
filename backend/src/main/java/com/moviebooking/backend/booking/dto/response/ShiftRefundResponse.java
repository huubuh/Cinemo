package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.booking.model.enums.CounterPayment;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record ShiftRefundResponse(UUID id, String code, BigDecimal totalAmount, CounterPayment paymentMethod,
                                  Instant confirmedAt, Instant refundedAt, String reason) {}
