package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.Coupon;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public interface CouponRepository extends JpaRepository<Coupon, UUID> {

    @Query("""
            select c from Coupon c
            where c.promotion.id = :promotionId and c.active and c.startsAt <= :now and c.endsAt > :now
              and (c.usageLimit is null or c.usedCount < c.usageLimit)
            order by c.endsAt, c.code
            """)
    List<Coupon> findUsable(@Param("promotionId") UUID promotionId, @Param("now") Instant now);
}
