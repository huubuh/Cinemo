package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.GiftRedemption;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface GiftRedemptionRepository extends JpaRepository<GiftRedemption, UUID> {

    @EntityGraph(attributePaths = "gift")
    List<GiftRedemption> findAllByUserIdOrderByCreatedAtDesc(UUID userId);
}
