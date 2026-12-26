package com.moviebooking.backend.booking.repository;

import com.moviebooking.backend.booking.model.Coupon;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.Collection;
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

    // Khóa theo id để tránh deadlock
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select c from Coupon c where c.code = :code or c.id = :currentId order by c.id")
    List<Coupon> findForUpdate(@Param("code") String code, @Param("currentId") UUID currentId);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select c from Coupon c where c.id in :ids order by c.id")
    List<Coupon> findAllForUpdate(@Param("ids") Collection<UUID> ids);
}
