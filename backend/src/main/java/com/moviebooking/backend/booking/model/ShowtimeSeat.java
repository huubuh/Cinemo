package com.moviebooking.backend.booking.model;

import com.moviebooking.backend.cinema.model.Seat;
import com.moviebooking.backend.common.model.BaseEntity;
import com.moviebooking.backend.showtime.model.Showtime;

import com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;
import java.util.UUID;

@Entity
@Table(name = "showtime_seats", uniqueConstraints = @UniqueConstraint(columnNames = {"showtime_id", "seat_id"}),
        indexes = @Index(name = "idx_showtime_seat_booking", columnList = "held_by_booking_id"))
@Getter
@Setter
@NoArgsConstructor
public class ShowtimeSeat extends BaseEntity {
    // Ghi qua cột ID, quan hệ chỉ để đọc
    @Column(name = "showtime_id", nullable = false)
    private UUID showtimeId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "showtime_id", insertable = false, updatable = false)
    private Showtime showtime;
    @Column(name = "seat_id", nullable = false)
    private UUID seatId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "seat_id", insertable = false, updatable = false)
    private Seat seat;
    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal price;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private ShowtimeSeatStatus status = ShowtimeSeatStatus.AVAILABLE;
    @ManyToOne(fetch = FetchType.LAZY)
    private Booking heldByBooking;
}
