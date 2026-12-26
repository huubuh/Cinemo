package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.Promotion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PromotionRepository extends JpaRepository<Promotion, UUID> {

    String RUNNING = "select p from Promotion p where p.active and p.startsAt <= :now and p.endsAt > :now ";

    @Query(RUNNING + "order by p.startsAt desc, p.id")
    List<Promotion> findRunning(@Param("now") Instant now);

    @Query(RUNNING + "and p.id = :id")
    Optional<Promotion> findRunningById(@Param("id") UUID id, @Param("now") Instant now);
}
