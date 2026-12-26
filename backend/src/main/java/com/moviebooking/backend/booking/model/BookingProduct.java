package com.moviebooking.backend.booking.model;

import com.moviebooking.backend.cinema.model.Product;
import com.moviebooking.backend.common.model.BaseEntity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;
import java.util.UUID;


@Entity
@Table(name = "booking_products", uniqueConstraints = @UniqueConstraint(columnNames = {"booking_id", "product_id"}))
@Getter
@Setter
@NoArgsConstructor
public class BookingProduct extends BaseEntity {
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Booking booking;
    // Ghi qua cột ID, quan hệ chỉ để đọc
    @Column(name = "product_id", nullable = false)
    private UUID productId;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "product_id", insertable = false, updatable = false)
    private Product product;
    @Column(nullable = false)
    private String productName;
    private int quantity;
    @Column(nullable = false, precision = 14, scale = 2)
    private BigDecimal unitPrice;
}
