package com.moviebooking.backend.booking.dto.request;

import com.moviebooking.backend.booking.model.enums.CounterPayment;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;

public record CounterSaleRequest(
        UUID showtimeId,
        @Size(max = 8, message = "Mỗi đơn đặt tối đa 8 ghế") Set<@NotNull UUID> seatIds,
        @Size(max = 20, message = "Mỗi đơn tối đa 20 món khác nhau")
        Map<UUID, @NotNull(message = "Số lượng không được để trống")
                @Min(value = 1, message = "Số lượng phải lớn hơn 0")
                @Max(value = 10, message = "Mỗi món tối đa 10 phần") Integer> products,
        @NotNull(message = "Chọn cách thanh toán") CounterPayment paymentMethod
) {
    public CounterSaleRequest {
        seatIds = Objects.requireNonNullElse(seatIds, Set.of());
        products = Objects.requireNonNullElse(products, Map.of());
    }

    @AssertTrue(message = "Phải chọn ghế hoặc bắp nước")
    public boolean isNotEmpty() {
        return !seatIds.isEmpty() || !products.isEmpty();
    }

    @AssertTrue(message = "Suất chiếu không được để trống")
    public boolean isShowtimeChosen() {
        return seatIds.isEmpty() || showtimeId != null;
    }
}
