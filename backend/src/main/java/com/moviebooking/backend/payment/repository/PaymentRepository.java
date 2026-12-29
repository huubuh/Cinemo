package com.moviebooking.backend.payment.repository;

import com.moviebooking.backend.payment.dto.response.AdminRefundResponse;
import com.moviebooking.backend.payment.dto.response.RefundResponse;
import com.moviebooking.backend.payment.model.Payment;
import com.moviebooking.backend.payment.model.enums.PaymentStatus;
import com.moviebooking.backend.payment.model.enums.RefundStatus;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PaymentRepository extends JpaRepository<Payment, UUID> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Payment p where p.transactionReference = :reference")
    Optional<Payment> findForUpdate(@Param("reference") String reference);

    List<Payment> findAllByBookingIdAndStatus(UUID bookingId, PaymentStatus status);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Payment p where p.id = :id")
    Optional<Payment> findForUpdate(@Param("id") UUID id);

    @Modifying
    @Query("""
            update versioned Payment p
            set p.refundStatus = com.moviebooking.backend.payment.model.enums.RefundStatus.PENDING
            where p.bookingId in :bookingIds and p.refundStatus is null
              and p.status = com.moviebooking.backend.payment.model.enums.PaymentStatus.SUCCESS
            """)
    void requestRefunds(@Param("bookingIds") Collection<UUID> bookingIds);

    @Query("select p.id from Payment p where p.refundStatus = :status order by p.updatedAt")
    List<UUID> findIdsByRefundStatus(@Param("status") RefundStatus status, Pageable pageable);

    @Query("""
            select new com.moviebooking.backend.payment.dto.response.RefundResponse(
                p.id, p.amount, p.refundStatus)
            from Payment p where p.bookingId = :bookingId and p.booking.customerId = :customerId
              and p.refundStatus is not null
            order by p.paidAt
            """)
    List<RefundResponse> findRefunds(@Param("bookingId") UUID bookingId, @Param("customerId") UUID customerId);

    @Query("""
            select new com.moviebooking.backend.payment.dto.response.AdminRefundResponse(
                p.id, b.code, u.fullName, u.email, p.amount, p.transactionReference, p.paidAt,
                p.refundStatus, p.refundErrorCode, p.refundedAt)
            from Payment p join p.booking b left join b.customer u
            where p.refundStatus is not null and (:status is null or p.refundStatus = :status)
              and (locate(:q, lower(b.code)) > 0 or locate(:q, u.email) > 0 or locate(:q, lower(u.fullName)) > 0)
            order by p.updatedAt desc, p.id
            """)
    Page<AdminRefundResponse> searchRefunds(@Param("q") String q, @Param("status") RefundStatus status,
                                            Pageable pageable);
}
