package com.moviebooking.backend.auth.model;

import com.moviebooking.backend.cinema.model.Cinema;
import com.moviebooking.backend.common.model.BaseEntity;

import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import com.moviebooking.backend.auth.model.enums.AccountStatus;
import com.moviebooking.backend.auth.model.enums.Role;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
public class User extends BaseEntity {
    @Column(nullable = false, unique = true, length = 254)
    private String email;
    private String passwordHash;
    private boolean emailVerified;
    @Column(unique = true)
    private String googleSubject;
    @Column(nullable = false)
    private String fullName;
    @Column(unique = true, length = 20)
    private String phone;
    private LocalDate dateOfBirth;
    @Column(length = 1000)
    private String avatarUrl;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private Role role = Role.CUSTOMER;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private AccountStatus status = AccountStatus.ACTIVE;
    private int loyaltyPoints;
    @Column(name = "cinema_id")
    private UUID cinemaId;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "cinema_id", insertable = false, updatable = false)
    private Cinema cinema;

    public void ensureActive() {
        if (status != AccountStatus.ACTIVE) {
            throw new AppException(ErrorCode.ACCOUNT_LOCKED);
        }
    }
}
