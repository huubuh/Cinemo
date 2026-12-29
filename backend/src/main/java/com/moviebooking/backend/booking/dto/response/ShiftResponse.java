package com.moviebooking.backend.booking.dto.response;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record ShiftResponse(UUID id, String staffName, UUID cinemaId, String cinemaName, Instant startsAt,
                            Instant endsAt, BigDecimal openingCash, BigDecimal soldCash, BigDecimal refundedCash,
                            BigDecimal soldTransfer, BigDecimal refundedTransfer, BigDecimal expectedCash,
                            BigDecimal closingCash, String report) {

    public ShiftResponse(UUID id, String staffName, UUID cinemaId, String cinemaName, Instant startsAt,
                         Instant endsAt, BigDecimal openingCash, BigDecimal soldCash, BigDecimal refundedCash,
                         BigDecimal soldTransfer, BigDecimal refundedTransfer, BigDecimal closingCash, String report) {
        this(id, staffName, cinemaId, cinemaName, startsAt, endsAt, openingCash, soldCash, refundedCash,
                soldTransfer, refundedTransfer, openingCash.add(soldCash).subtract(refundedCash), closingCash, report);
    }
}
