package com.moviebooking.backend.payment.dto.response;

import com.moviebooking.backend.payment.model.enums.RefundStatus;

import java.math.BigDecimal;
import java.util.UUID;

public record RefundResponse(UUID id, BigDecimal amount, RefundStatus status) {}
