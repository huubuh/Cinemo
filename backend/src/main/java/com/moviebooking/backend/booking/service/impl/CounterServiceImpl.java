package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.auth.service.UserService;
import com.moviebooking.backend.booking.dto.request.StockImportRequest;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.CheckInResponse;
import com.moviebooking.backend.booking.dto.response.FreeSeatsResponse;
import com.moviebooking.backend.booking.model.Booking;
import com.moviebooking.backend.booking.model.Ticket;
import com.moviebooking.backend.booking.model.enums.BookingChannel;
import com.moviebooking.backend.booking.model.enums.BookingStatus;
import com.moviebooking.backend.booking.model.enums.TicketStatus;
import com.moviebooking.backend.booking.repository.BookingRepository;
import com.moviebooking.backend.booking.repository.ShowtimeSeatRepository;
import com.moviebooking.backend.booking.repository.TicketRepository;
import com.moviebooking.backend.booking.service.BookingService;
import com.moviebooking.backend.booking.service.CounterService;
import com.moviebooking.backend.cinema.service.ProductService;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.util.Collection;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CounterServiceImpl implements CounterService {

    private static final Duration CHECK_IN_BEFORE = Duration.ofHours(1);

    private final TicketRepository ticketRepository;
    private final BookingRepository bookingRepository;
    private final ShowtimeSeatRepository showtimeSeatRepository;
    private final BookingService bookingService;
    private final ProductService productService;
    private final UserService userService;

    @Override
    @Transactional
    public CheckInResponse checkIn(UUID staffId, String code) {
        Ticket ticket = ticketRepository.findForUpdate(code.strip())
                .orElseThrow(() -> new AppException(ErrorCode.TICKET_NOT_FOUND));
        checkCinema(ticket.getBooking(), staffId);
        if (ticket.getStatus() == TicketStatus.USED) {
            throw new AppException(ErrorCode.TICKET_USED);
        }
        CheckInResponse info = ticketRepository.findCheckIn(ticket.getId());
        Instant now = Instant.now();
        if (now.isBefore(info.startsAt().minus(CHECK_IN_BEFORE)) || !now.isBefore(info.endsAt())) {
            throw new AppException(ErrorCode.CHECK_IN_CLOSED);
        }
        ticket.setStatus(TicketStatus.USED);
        ticket.setCheckedInAt(now);
        ticket.setCheckedInById(staffId);
        return info;
    }

    @Override
    public BookingResponse getOrder(UUID staffId, String code) {
        // Đơn quầy còn chờ thu hoặc trả tiền
        String value = code.strip();
        Booking booking = bookingRepository.findByCode(value.toUpperCase(Locale.ROOT))
                .or(() -> bookingRepository.findByTicketCode(value))
                .filter(b -> b.getStatus() == BookingStatus.CONFIRMED || b.getChannel() == BookingChannel.POS)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
        checkCinema(booking, staffId);
        return bookingService.getById(booking.getId());
    }

    @Override
    public List<FreeSeatsResponse> countFreeSeats(Collection<UUID> showtimeIds) {
        return showtimeSeatRepository.countFree(showtimeIds, Instant.now());
    }

    @Override
    @Transactional
    public BookingResponse deliverProducts(UUID staffId, UUID bookingId) {
        Booking booking = bookingRepository.findForUpdate(bookingId)
                .filter(b -> b.getStatus() == BookingStatus.CONFIRMED)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
        checkCinema(booking, staffId);
        if (booking.getProductsDeliveredAt() != null) {
            throw new AppException(ErrorCode.PRODUCTS_DELIVERED);
        }
        booking.setProductsDeliveredAt(Instant.now());
        return bookingService.getById(bookingId);
    }

    @Override
    @Transactional
    public void importStock(UUID staffId, StockImportRequest request) {
        productService.changeStock(userService.getStaffCinemaId(staffId), request.products());
    }

    private void checkCinema(Booking booking, UUID staffId) {
        if (!booking.getCinemaId().equals(userService.getStaffCinemaId(staffId))) {
            throw new AppException(ErrorCode.WRONG_CINEMA);
        }
    }
}
