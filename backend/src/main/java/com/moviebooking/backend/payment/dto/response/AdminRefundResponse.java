package com.moviebooking.backend.payment.dto.response;

import com.moviebooking.backend.payment.model.enums.RefundStatus;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record AdminRefundResponse(UUID id, String bookingCode, String customerName, String customerEmail,
                                  BigDecimal amount, String transactionReference, Instant paidAt,
                                  RefundStatus status, String errorCode, Instant refundedAt) {}
