package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.booking.model.Booking;
import com.moviebooking.backend.booking.model.BookingProduct;
import com.moviebooking.backend.booking.model.Coupon;
import com.moviebooking.backend.booking.model.enums.DiscountType;
import com.moviebooking.backend.booking.repository.BookingProductRepository;
import com.moviebooking.backend.booking.repository.BookingRepository;
import com.moviebooking.backend.booking.repository.CouponRepository;
import com.moviebooking.backend.booking.service.BookingExtraService;
import com.moviebooking.backend.cinema.dto.response.ProductResponse;
import com.moviebooking.backend.cinema.service.ProductService;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Collection;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.TreeMap;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class BookingExtraServiceImpl implements BookingExtraService {

    private final BookingRepository bookingRepository;
    private final BookingProductRepository bookingProductRepository;
    private final CouponRepository couponRepository;
    private final ProductService productService;

    @Override
    public void setProducts(Booking booking, Map<UUID, Integer> quantities) {
        List<BookingProduct> lines = bookingProductRepository.findAllByBookingIds(List.of(booking.getId()));
        Map<UUID, Integer> changes = new HashMap<>();
        lines.forEach(line -> changes.put(line.getProductId(), line.getQuantity()));
        quantities.forEach((productId, quantity) -> changes.merge(productId, -quantity, Integer::sum));
        changes.values().removeIf(change -> change == 0);
        if (changes.isEmpty()) {
            return;
        }
        Map<UUID, ProductResponse> products = productService.changeStock(booking.getCinemaId(), changes).stream()
                .collect(Collectors.toMap(ProductResponse::id, Function.identity()));

        BigDecimal seatTotal = booking.getSubtotal().subtract(total(lines));
        Map<UUID, BookingProduct> previous = lines.stream()
                .collect(Collectors.toMap(BookingProduct::getProductId, Function.identity()));
        List<BookingProduct> kept = new ArrayList<>();
        quantities.forEach((productId, quantity) -> {
            BookingProduct line = previous.remove(productId);
            if (line == null) {
                ProductResponse product = products.get(productId);
                line = new BookingProduct();
                line.setBooking(booking);
                line.setProductId(productId);
                line.setProductName(product.name());
                line.setUnitPrice(product.price());
            }
            line.setQuantity(quantity);
            kept.add(line);
        });
        bookingProductRepository.deleteAll(List.copyOf(previous.values()));
        bookingProductRepository.saveAll(kept);

        updateSubtotal(booking, seatTotal.add(total(kept)));
    }

    @Override
    public void setCoupon(Booking booking, String code) {
        Coupon current = booking.getCoupon();
        if (code == null) {
            if (current != null) {
                removeCoupon(booking);
                updateTotal(booking);
            }
            return;
        }
        Coupon coupon = couponRepository.findForUpdate(code, current == null ? null : current.getId()).stream()
                .filter(c -> c.getCode().equals(code)).findFirst()
                .orElseThrow(() -> new AppException(ErrorCode.COUPON_INVALID));
        if (current != null && Objects.equals(current.getId(), coupon.getId())) {
            return;
        }
        checkUsable(coupon, booking);
        if (current != null) {
            current.setUsedCount(current.getUsedCount() - 1);
        }
        coupon.setUsedCount(coupon.getUsedCount() + 1);
        booking.setCoupon(coupon);
        updateTotal(booking);
    }

    @Override
    public void release(Collection<Booking> bookings) {
        // Khóa theo id rạp để tránh deadlock
        Map<UUID, Map<UUID, Integer>> returned = new TreeMap<>();
        bookingProductRepository.findAllByBookingIds(bookings.stream().map(Booking::getId).toList())
                .stream().filter(line -> line.getBooking().getProductsDeliveredAt() == null)
                .forEach(line -> returned.computeIfAbsent(line.getBooking().getCinemaId(), id -> new HashMap<>())
                        .merge(line.getProductId(), line.getQuantity(), Integer::sum));
        returned.forEach(productService::changeStock);

        releaseCoupons(bookings.stream().map(Booking::getCoupon).filter(Objects::nonNull)
                .collect(Collectors.groupingBy(Coupon::getId, Collectors.summingInt(coupon -> 1))));
    }

    @Override
    public List<BookingProduct> move(UUID fromId, Booking to) {
        Booking from = bookingRepository.findById(fromId)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
        List<BookingProduct> lines = bookingProductRepository.findAllByBookingIds(List.of(fromId));
        lines.forEach(line -> line.setBooking(to));
        to.setCoupon(from.getCoupon());
        from.setCoupon(null);
        updateSubtotal(from, from.getSubtotal().subtract(total(lines)));
        updateSubtotal(to, to.getSubtotal().add(total(lines)));
        return lines;
    }

    private void updateSubtotal(Booking booking, BigDecimal subtotal) {
        booking.setSubtotal(subtotal);
        Coupon coupon = booking.getCoupon();
        if (coupon != null && subtotal.compareTo(coupon.getMinOrderAmount()) < 0) {
            removeCoupon(booking);
        }
        updateTotal(booking);
    }

    private void removeCoupon(Booking booking) {
        releaseCoupons(Map.of(booking.getCoupon().getId(), 1));
        booking.setCoupon(null);
    }

    private void releaseCoupons(Map<UUID, Integer> uses) {
        if (!uses.isEmpty()) {
            couponRepository.findAllForUpdate(List.copyOf(uses.keySet()))
                    .forEach(coupon -> coupon.setUsedCount(coupon.getUsedCount() - uses.get(coupon.getId())));
        }
    }

    private void checkUsable(Coupon coupon, Booking booking) {
        Instant now = Instant.now();
        if (!coupon.isActive() || coupon.getStartsAt().isAfter(now) || !coupon.getEndsAt().isAfter(now)
                || (coupon.getUsageLimit() != null && coupon.getUsedCount() >= coupon.getUsageLimit())) {
            throw new AppException(ErrorCode.COUPON_INVALID);
        }
        if (booking.getSubtotal().compareTo(coupon.getMinOrderAmount()) < 0) {
            throw new AppException(ErrorCode.COUPON_MIN_ORDER);
        }
        if (coupon.getPerUserLimit() != null && bookingRepository.countCouponUses(
                coupon.getId(), booking.getCustomerId()) >= coupon.getPerUserLimit()) {
            throw new AppException(ErrorCode.COUPON_USED_UP);
        }
    }

    private static void updateTotal(Booking booking) {
        BigDecimal discount = booking.getCoupon() == null
                ? BigDecimal.ZERO : discount(booking.getCoupon(), booking.getSubtotal());
        booking.setDiscountAmount(discount);
        booking.setTotalAmount(booking.getSubtotal().subtract(discount));
    }

    private static BigDecimal discount(Coupon coupon, BigDecimal subtotal) {
        BigDecimal discount = coupon.getDiscountType() == DiscountType.PERCENTAGE
                ? subtotal.multiply(coupon.getDiscountValue()).movePointLeft(2).setScale(0, RoundingMode.DOWN)
                : coupon.getDiscountValue();
        if (coupon.getMaxDiscountAmount() != null) {
            discount = discount.min(coupon.getMaxDiscountAmount());
        }
        return discount.min(subtotal);
    }

    private static BigDecimal total(List<BookingProduct> lines) {
        return lines.stream().map(line -> line.getUnitPrice().multiply(BigDecimal.valueOf(line.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }
}
