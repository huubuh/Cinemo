package com.moviebooking.backend.cinema.repository;

import com.moviebooking.backend.cinema.model.CinemaProduct;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CinemaProductRepository extends JpaRepository<CinemaProduct, UUID> {

    List<CinemaProduct> findAllByCinema_Id(UUID cinemaId);

    Optional<CinemaProduct> findByCinema_IdAndProduct_Id(UUID cinemaId, UUID productId);
}
