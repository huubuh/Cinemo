package com.moviebooking.backend.booking.dto.event;

import java.util.UUID;

public record BookingConfirmedEvent(UUID bookingId, UUID customerId) {}
