package com.moviebooking.backend.booking.model;

import com.moviebooking.backend.auth.model.User;
import com.moviebooking.backend.cinema.model.Cinema;
import com.moviebooking.backend.common.model.BaseEntity;

import com.moviebooking.backend.booking.model.enums.ShiftStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "work_shifts", indexes = @Index(name = "idx_shift_staff_status", columnList = "staff_id, status"))
@Getter
@Setter
@NoArgsConstructor
public class WorkShift extends BaseEntity {
    // Ghi qua cột ID, quan hệ chỉ để đọc
    @Column(name = "staff_id", nullable = false)
    private UUID staffId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "staff_id", insertable = false, updatable = false)
    private User staff;
    @Column(name = "cinema_id", nullable = false)
    private UUID cinemaId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cinema_id", insertable = false, updatable = false)
    private Cinema cinema;
    @Column(nullable = false)
    private Instant startsAt;
    private Instant endsAt;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private ShiftStatus status = ShiftStatus.OPEN;
    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal openingCash;
    @Column(precision = 14, scale = 2)
    private BigDecimal closingCash;
    @Column(length = 5000)
    private String report;

    // Mapper không được dùng User của auth
    public String getStaffName() {
        return staff == null ? null : staff.getFullName();
    }
}
