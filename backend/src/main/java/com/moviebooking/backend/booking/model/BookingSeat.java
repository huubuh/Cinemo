package com.moviebooking.backend.booking.model;

import com.moviebooking.backend.common.model.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.UUID;

// Lưu ghế lúc đặt, không đổi khi ghế được nhả hay phòng đánh số lại
@Entity
@Table(name = "booking_seats", uniqueConstraints = @UniqueConstraint(columnNames = {"booking_id", "seat_id"}))
@Getter
@Setter
@NoArgsConstructor
public class BookingSeat extends BaseEntity {
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Booking booking;
    @Column(nullable = false)
    private UUID seatId;
    @Column(nullable = false, length = 10)
    private String seatLabel;
    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal price;
}
