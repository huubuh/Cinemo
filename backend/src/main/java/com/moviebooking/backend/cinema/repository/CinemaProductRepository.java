package com.moviebooking.backend.cinema.repository;

import com.moviebooking.backend.cinema.model.CinemaProduct;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface CinemaProductRepository extends JpaRepository<CinemaProduct, UUID> {

    List<CinemaProduct> findAllByCinema_Id(UUID cinemaId);

    Optional<CinemaProduct> findByCinema_IdAndProduct_Id(UUID cinemaId, UUID productId);

    @Query("""
            select s from CinemaProduct s join fetch s.product p
            where s.cinema.id = :cinemaId and s.active and p.active
            order by p.type, p.name, p.id
            """)
    List<CinemaProduct> findForSale(@Param("cinemaId") UUID cinemaId);

    // Khóa theo id để tránh deadlock
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("""
            select s from CinemaProduct s
            where s.cinema.id = :cinemaId and s.product.id in :productIds
            order by s.product.id
            """)
    List<CinemaProduct> findForUpdate(@Param("cinemaId") UUID cinemaId, @Param("productIds") Collection<UUID> productIds);
}
