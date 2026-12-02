package com.moviebooking.backend.booking.dto.response;

import java.util.List;
import java.util.UUID;

public record SeatMapResponse(UUID showtimeId, int totalRows, int totalColumns, List<SeatMapItemResponse> seats) {}
