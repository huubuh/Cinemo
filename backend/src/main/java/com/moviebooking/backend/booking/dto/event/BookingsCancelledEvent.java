package com.moviebooking.backend.booking.dto.event;

import java.util.List;
import java.util.UUID;

// Chỉ gồm đơn đã xác nhận
public record BookingsCancelledEvent(List<UUID> bookingIds) {}
