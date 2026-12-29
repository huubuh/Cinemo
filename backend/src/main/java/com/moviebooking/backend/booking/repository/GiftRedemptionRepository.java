package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.GiftRedemption;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface GiftRedemptionRepository extends JpaRepository<GiftRedemption, UUID> {

    @EntityGraph(attributePaths = "gift")
    List<GiftRedemption> findAllByUserIdOrderByCreatedAtDesc(UUID userId);

    @EntityGraph(attributePaths = "gift")
    Optional<GiftRedemption> findByCode(String code);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select r from GiftRedemption r where r.id = :id")
    Optional<GiftRedemption> findForUpdate(@Param("id") UUID id);
}
