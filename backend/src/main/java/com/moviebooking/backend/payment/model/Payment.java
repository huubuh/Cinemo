package com.moviebooking.backend.payment.model;

import com.moviebooking.backend.booking.model.Booking;
import com.moviebooking.backend.common.model.BaseEntity;

import com.moviebooking.backend.payment.model.enums.PaymentMethod;
import com.moviebooking.backend.payment.model.enums.PaymentStatus;
import com.moviebooking.backend.payment.model.enums.RefundStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "payments", indexes = @Index(name = "idx_payment_booking", columnList = "booking_id"))
@Getter
@Setter
@NoArgsConstructor
public class Payment extends BaseEntity {
    @Column(name = "booking_id", nullable = false)
    private UUID bookingId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "booking_id", insertable = false, updatable = false)
    private Booking booking;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private PaymentMethod method;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private PaymentStatus status = PaymentStatus.PENDING;
    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal amount;
    @Column(length = 100)
    private String provider;
    @Column(unique = true)
    private String transactionReference;
    private Instant paidAt;
    // null: không phải hoàn tiền
    @Enumerated(EnumType.STRING)
    @Column(length = 30)
    private RefundStatus refundStatus;
    @Column(length = 10)
    private String refundErrorCode;
    private Instant refundedAt;
}
