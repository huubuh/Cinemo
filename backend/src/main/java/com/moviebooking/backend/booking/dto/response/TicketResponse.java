package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.booking.model.enums.TicketStatus;

import java.math.BigDecimal;

public record TicketResponse(String code, String qrToken, String seatLabel, BigDecimal price, TicketStatus status) {}
