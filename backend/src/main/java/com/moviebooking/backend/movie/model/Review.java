package com.moviebooking.backend.movie.model;

import com.moviebooking.backend.auth.model.User;
import com.moviebooking.backend.common.model.BaseEntity;

import com.moviebooking.backend.movie.model.enums.ReviewStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "reviews", uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "movie_id"}),
        indexes = @Index(name = "idx_review_movie_created", columnList = "movie_id, created_at"))
@Getter
@Setter
@NoArgsConstructor
public class Review extends BaseEntity {
    // Ghi qua cột ID, quan hệ chỉ để đọc
    @Column(name = "user_id", nullable = false)
    private UUID userId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", insertable = false, updatable = false)
    private User user;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Movie movie;
    private int rating;
    @Column(length = 5000)
    private String comment;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private ReviewStatus status = ReviewStatus.VISIBLE;
    @ManyToOne(fetch = FetchType.LAZY)
    private User moderatedBy;
    private Instant moderatedAt;
}
