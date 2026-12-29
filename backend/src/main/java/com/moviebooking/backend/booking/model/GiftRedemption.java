package com.moviebooking.backend.booking.model;

import com.moviebooking.backend.auth.model.User;
import com.moviebooking.backend.common.model.BaseEntity;

import com.moviebooking.backend.booking.model.enums.GiftRedemptionStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "gift_redemptions",
        indexes = @Index(name = "idx_gift_redemption_user_created", columnList = "user_id, created_at"))
@Getter
@Setter
@NoArgsConstructor
public class GiftRedemption extends BaseEntity {
    @Column(nullable = false, unique = true, length = 50)
    private String code;
    // Ghi qua cột ID, quan hệ chỉ để đọc
    @Column(name = "user_id", nullable = false)
    private UUID userId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", insertable = false, updatable = false)
    private User user;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Gift gift;
    private int quantity;
    private int pointsSpent;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private GiftRedemptionStatus status = GiftRedemptionStatus.PENDING;
    @Column(name = "fulfilled_by_id")
    private UUID fulfilledById;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "fulfilled_by_id", insertable = false, updatable = false)
    private User fulfilledBy;
    private Instant fulfilledAt;
}
