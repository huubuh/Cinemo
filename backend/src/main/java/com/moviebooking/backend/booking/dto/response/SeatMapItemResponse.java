package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus;
import com.moviebooking.backend.cinema.model.enums.SeatType;

import java.math.BigDecimal;
import java.util.UUID;

// price null: suất chưa có giá cho loại ghế này
public record SeatMapItemResponse(UUID seatId, String rowLabel, int seatNumber, int rowIndex, int columnIndex,
                                  SeatType type, ShowtimeSeatStatus status, BigDecimal price) {}
