package com.moviebooking.backend.booking.model;

import com.moviebooking.backend.auth.model.User;
import com.moviebooking.backend.cinema.model.Cinema;
import com.moviebooking.backend.common.model.BaseEntity;
import com.moviebooking.backend.showtime.model.Showtime;

import com.moviebooking.backend.booking.model.enums.BookingChannel;
import com.moviebooking.backend.booking.model.enums.BookingStatus;
import com.moviebooking.backend.booking.model.enums.CounterPayment;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "bookings", indexes = {
        @Index(name = "idx_booking_customer_created", columnList = "customer_id, created_at"),
        @Index(name = "idx_booking_status_expires", columnList = "status, expires_at"),
        @Index(name = "idx_booking_shift", columnList = "shift_id"),
        @Index(name = "idx_booking_refund_shift", columnList = "refund_shift_id")
})
@Getter
@Setter
@NoArgsConstructor
public class Booking extends BaseEntity {
    @Column(nullable = false, unique = true, length = 50)
    private String code;
    // Ghi qua cột ID, quan hệ chỉ để đọc
    @Column(name = "customer_id")
    private UUID customerId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", insertable = false, updatable = false)
    private User customer;
    @ManyToOne(fetch = FetchType.LAZY)
    private WorkShift shift;
    // Ca đã trả tiền cho khách
    @ManyToOne(fetch = FetchType.LAZY)
    private WorkShift refundShift;
    private Instant refundedAt;
    @Column(length = 500)
    private String refundReason;
    @Column(name = "cinema_id", nullable = false)
    private UUID cinemaId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cinema_id", insertable = false, updatable = false)
    private Cinema cinema;
    @Column(name = "showtime_id")
    private UUID showtimeId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "showtime_id", insertable = false, updatable = false)
    private Showtime showtime;
    @ManyToOne(fetch = FetchType.LAZY)
    private Coupon coupon;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private BookingChannel channel = BookingChannel.ONLINE;
    // null với đơn online
    @Enumerated(EnumType.STRING)
    @Column(length = 30)
    private CounterPayment paymentMethod;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private BookingStatus status = BookingStatus.PENDING;
    @Column(length = 20)
    private String contactPhone;
    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal subtotal;
    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal discountAmount;
    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal totalAmount;
    private int pointsEarned;
    private Instant expiresAt;
    private Instant confirmedAt;
    private Instant productsDeliveredAt;

    // Suất bị hủy, quầy chưa trả tiền mặt
    public boolean isCashOwed() {
        return status == BookingStatus.CANCELLED && paymentMethod == CounterPayment.CASH && refundShift == null;
    }
}
