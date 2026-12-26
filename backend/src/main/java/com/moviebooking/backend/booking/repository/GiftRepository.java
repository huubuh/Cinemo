package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.Gift;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface GiftRepository extends JpaRepository<Gift, UUID> {
}
