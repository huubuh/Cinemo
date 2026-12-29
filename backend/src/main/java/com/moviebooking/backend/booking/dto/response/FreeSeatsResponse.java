package com.moviebooking.backend.booking.dto.response;

import java.util.UUID;

public record FreeSeatsResponse(UUID showtimeId, long count) {}
