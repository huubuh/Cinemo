package com.moviebooking.backend.booking.service.impl;

import com.moviebooking.backend.auth.service.UserService;
import com.moviebooking.backend.booking.dto.event.BookingConfirmedEvent;
import com.moviebooking.backend.booking.dto.event.BookingsCancelledEvent;
import com.moviebooking.backend.booking.dto.request.BookingCouponRequest;
import com.moviebooking.backend.booking.dto.request.BookingProductsRequest;
import com.moviebooking.backend.booking.dto.request.BookingRequest;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.BookingSummaryResponse;
import com.moviebooking.backend.booking.dto.response.SeatMapResponse;
import com.moviebooking.backend.booking.dto.response.TicketResponse;
import com.moviebooking.backend.booking.mapper.BookingMapper;
import com.moviebooking.backend.booking.model.Booking;
import com.moviebooking.backend.booking.model.BookingProduct;
import com.moviebooking.backend.booking.model.BookingSeat;
import com.moviebooking.backend.booking.model.ShowtimeSeat;
import com.moviebooking.backend.booking.model.Ticket;
import com.moviebooking.backend.booking.model.enums.BookingStatus;
import com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus;
import com.moviebooking.backend.booking.repository.BookingProductRepository;
import com.moviebooking.backend.booking.repository.BookingRepository;
import com.moviebooking.backend.booking.repository.BookingSeatRepository;
import com.moviebooking.backend.booking.repository.ShowtimeSeatRepository;
import com.moviebooking.backend.booking.repository.TicketRepository;
import com.moviebooking.backend.booking.service.BookingExtraService;
import com.moviebooking.backend.booking.service.BookingService;
import com.moviebooking.backend.cinema.dto.response.RoomLayoutResponse;
import com.moviebooking.backend.cinema.dto.response.SeatResponse;
import com.moviebooking.backend.cinema.model.enums.SeatStatus;
import com.moviebooking.backend.cinema.model.enums.SeatType;
import com.moviebooking.backend.cinema.service.RoomService;
import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import com.moviebooking.backend.common.util.DbUtils;
import com.moviebooking.backend.common.util.TextUtils;
import com.moviebooking.backend.common.util.TimeUtils;
import com.moviebooking.backend.movie.dto.event.ReviewSavingEvent;
import com.moviebooking.backend.showtime.dto.event.ShowtimeCancelledEvent;
import com.moviebooking.backend.showtime.dto.response.SeatPriceResponse;
import com.moviebooking.backend.showtime.dto.response.ShowtimeResponse;
import com.moviebooking.backend.showtime.service.ShowtimeService;
import com.moviebooking.backend.showtime.service.TicketPriceService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.context.event.EventListener;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Collection;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BookingServiceImpl implements BookingService {

    private static final Duration HOLD_TIME = Duration.ofMinutes(10);
    private static final Duration CANCEL_DEADLINE = Duration.ofHours(2);
    private static final int EXPIRE_BATCH = 200;
    // 10.000đ được 1 điểm
    private static final BigDecimal AMOUNT_PER_POINT = BigDecimal.valueOf(10_000);
    private static final String CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    private static final SecureRandom RANDOM = new SecureRandom();
    private static final Comparator<SeatResponse> SEAT_ORDER =
            Comparator.comparingInt(SeatResponse::rowIndex).thenComparingInt(SeatResponse::columnIndex);
    // So số ghế theo số để A2 đứng trước A10
    private static final Comparator<BookingSeat> LABEL_ORDER = Comparator
            .comparing((BookingSeat s) -> s.getSeatLabel().charAt(0))
            .thenComparingInt(s -> Integer.parseInt(s.getSeatLabel().substring(1)));

    private final BookingRepository bookingRepository;
    private final BookingSeatRepository bookingSeatRepository;
    private final ShowtimeSeatRepository showtimeSeatRepository;
    private final TicketRepository ticketRepository;
    private final BookingMapper bookingMapper;
    private final ShowtimeService showtimeService;
    private final TicketPriceService ticketPriceService;
    private final RoomService roomService;
    private final BookingProductRepository bookingProductRepository;
    private final BookingExtraService bookingExtraService;
    private final UserService userService;
    private final ApplicationEventPublisher eventPublisher;

    @Override
    public SeatMapResponse getSeatMap(UUID showtimeId) {
        ShowtimeResponse showtime = showtimeService.getById(showtimeId);
        RoomLayoutResponse layout = roomService.getLayout(showtime.roomId());
        Map<SeatType, BigDecimal> prices = prices(showtime);
        Map<UUID, ShowtimeSeat> rows = showtimeSeatRepository.findAllByShowtimeId(showtimeId).stream()
                .collect(Collectors.toMap(ShowtimeSeat::getSeatId, Function.identity()));
        Instant now = Instant.now();
        var seats = layout.seats().stream().map(seat -> {
            ShowtimeSeatStatus status = seat.status() != SeatStatus.AVAILABLE
                    ? ShowtimeSeatStatus.BLOCKED
                    : displayStatus(rows.get(seat.id()), now);
            return bookingMapper.toSeatMapItem(seat, status, prices.get(seat.type()));
        }).toList();
        return new SeatMapResponse(showtimeId, layout.totalRows(), layout.totalColumns(), seats);
    }

    @Override
    @Transactional
    public BookingResponse create(UUID customerId, BookingRequest request) {
        Instant now = Instant.now();
        ShowtimeResponse showtime = showtimeService.getById(request.showtimeId());
        if (!showtime.startsAt().isAfter(now)) {
            throw new AppException(ErrorCode.SHOWTIME_NOT_BOOKABLE);
        }
        Map<UUID, SeatResponse> roomSeats = roomService.getLayout(showtime.roomId()).seats().stream()
                .collect(Collectors.toMap(SeatResponse::id, Function.identity()));
        List<SeatResponse> chosen = request.seatIds().stream().map(roomSeats::get).toList();
        if (chosen.stream().anyMatch(seat -> seat == null || seat.status() != SeatStatus.AVAILABLE)) {
            throw new AppException(ErrorCode.INVALID_SEATS);
        }
        chosen = chosen.stream().sorted(SEAT_ORDER).toList();
        Map<SeatType, BigDecimal> prices = prices(showtime);
        if (chosen.stream().anyMatch(seat -> !prices.containsKey(seat.type()))) {
            throw new AppException(ErrorCode.SEAT_PRICE_NOT_SET);
        }

        bookingRepository.lockCustomerShowtime("booking:" + customerId + ":" + showtime.id());
        // Giữ ghế mới thất bại thì rollback, đơn cũ còn nguyên
        var previous = bookingRepository.findAllByCustomerIdAndShowtimeIdAndStatus(
                customerId, showtime.id(), BookingStatus.PENDING);
        if (!previous.isEmpty()) {
            previous.forEach(booking -> booking.setStatus(BookingStatus.CANCELLED));
            releaseSeats(previous);
        }

        Map<UUID, ShowtimeSeat> existing = showtimeSeatRepository.findForUpdate(showtime.id(), request.seatIds())
                .stream().collect(Collectors.toMap(ShowtimeSeat::getSeatId, Function.identity()));
        if (existing.values().stream().anyMatch(row -> !isFree(row, now))) {
            throw new AppException(ErrorCode.SEATS_UNAVAILABLE);
        }

        BigDecimal subtotal = chosen.stream().map(seat -> prices.get(seat.type()))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        Booking booking = new Booking();
        booking.setCode("BK" + randomCode(10));
        booking.setCustomerId(customerId);
        booking.setCinemaId(showtime.cinemaId());
        booking.setShowtimeId(showtime.id());
        booking.setSubtotal(subtotal);
        booking.setDiscountAmount(BigDecimal.ZERO);
        booking.setTotalAmount(subtotal);
        booking.setExpiresAt(now.plus(HOLD_TIME));
        bookingRepository.save(booking);

        List<ShowtimeSeat> created = new ArrayList<>();
        List<BookingSeat> bookingSeats = new ArrayList<>(chosen.size());
        for (SeatResponse seat : chosen) {
            ShowtimeSeat row = existing.get(seat.id());
            if (row == null) {
                row = new ShowtimeSeat();
                row.setShowtimeId(showtime.id());
                row.setSeatId(seat.id());
                created.add(row);
            }
            row.setStatus(ShowtimeSeatStatus.HELD);
            row.setHeldByBooking(booking);
            row.setPrice(prices.get(seat.type()));

            BookingSeat bookingSeat = new BookingSeat();
            bookingSeat.setBooking(booking);
            bookingSeat.setSeatId(seat.id());
            bookingSeat.setSeatLabel(seat.rowLabel() + seat.seatNumber());
            bookingSeat.setPrice(prices.get(seat.type()));
            bookingSeats.add(bookingSeat);
        }
        showtimeSeatRepository.saveAll(created);
        bookingSeatRepository.saveAll(bookingSeats);
        try {
            // UNIQUE (showtime_id, seat_id) chặn tạo trùng
            showtimeSeatRepository.flush();
        } catch (DataIntegrityViolationException e) {
            if (DbUtils.isUniqueViolation(e)) {
                throw new AppException(ErrorCode.SEATS_UNAVAILABLE);
            }
            throw e;
        }
        List<BookingProduct> products = previous.isEmpty() ? List.of()
                : bookingExtraService.move(previous.getFirst().getId(), booking);
        return bookingMapper.toResponse(booking, bookingSeats, products, List.of());
    }

    @Override
    public PageResponse<BookingResponse> listMine(UUID customerId, boolean upcoming, int page, int size) {
        Instant now = Instant.now();
        var pageable = PageRequest.of(page, size);
        var bookings = upcoming ? bookingRepository.findUpcoming(customerId, now, pageable)
                : bookingRepository.findPast(customerId, now, pageable);
        return PageResponse.of(bookings, toResponses(bookings.getContent()));
    }

    @Override
    public PageResponse<BookingSummaryResponse> list(String q, BookingStatus status, int page, int size) {
        var bookings = bookingRepository.search(TextUtils.toKeyword(q), status, PageRequest.of(page, size));
        return PageResponse.of(bookings, bookings.getContent());
    }

    @Override
    public BookingResponse getById(UUID id) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
        return toResponse(booking);
    }

    @Override
    public BookingResponse getMine(UUID id, UUID customerId) {
        Booking booking = bookingRepository.findById(id)
                .filter(b -> Objects.equals(b.getCustomerId(), customerId))
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
        return toResponse(booking);
    }

    @Override
    @Transactional
    public BookingResponse setProducts(UUID id, UUID customerId, BookingProductsRequest request) {
        Booking booking = findHeld(id, customerId);
        bookingExtraService.setProducts(booking, request.products());
        return toResponse(booking);
    }

    @Override
    @Transactional
    public BookingResponse setCoupon(UUID id, UUID customerId, BookingCouponRequest request) {
        Booking booking = findHeld(id, customerId);
        bookingExtraService.setCoupon(booking, request.code());
        return toResponse(booking);
    }

    @Override
    @Transactional
    public BookingResponse cancel(UUID id, UUID customerId) {
        Booking booking = findOwn(id, customerId);
        if (booking.getStatus() == BookingStatus.CONFIRMED) {
            Instant startsAt = showtimeService.getById(booking.getShowtimeId()).startsAt();
            if (startsAt.isBefore(Instant.now().plus(CANCEL_DEADLINE))) {
                throw new AppException(ErrorCode.CANCEL_TOO_LATE);
            }
        } else {
            requirePending(booking);
        }
        cancelAll(List.of(booking));
        return toResponse(booking);
    }

    @Override
    @Transactional
    public BookingResponse confirmFree(UUID id, UUID customerId) {
        Booking booking = findPending(id, customerId);
        if (booking.getTotalAmount().signum() > 0) {
            throw new AppException(ErrorCode.PAYMENT_REQUIRED);
        }
        return confirm(booking);
    }

    @Override
    @Transactional
    public BookingResponse confirmPaid(UUID id, BigDecimal paidAmount) {
        Booking booking = requirePending(bookingRepository.findForUpdate(id)
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND)));
        if (booking.getTotalAmount().compareTo(paidAmount) != 0) {
            throw new AppException(ErrorCode.PAYMENT_AMOUNT_MISMATCH);
        }
        return confirm(booking);
    }

    private BookingResponse confirm(Booking booking) {
        UUID id = booking.getId();
        Instant now = Instant.now();
        // Hết hạn thì ghế có thể đã có người khác giữ
        if (!booking.getExpiresAt().isAfter(now)) {
            throw new AppException(ErrorCode.BOOKING_EXPIRED);
        }
        // getById báo không tìm thấy nếu suất đã hủy/ẩn
        if (!showtimeService.getById(booking.getShowtimeId()).startsAt().isAfter(now)) {
            throw new AppException(ErrorCode.SHOWTIME_NOT_BOOKABLE);
        }
        // Đơn khác có thể vừa chiếm ghế đúng lúc hết hạn
        List<BookingSeat> bookingSeats = bookingSeatRepository.findAllByBookingIds(List.of(id));
        Map<UUID, ShowtimeSeat> held = showtimeSeatRepository.findHeldForUpdate(id).stream()
                .filter(seat -> seat.getStatus() == ShowtimeSeatStatus.HELD)
                .collect(Collectors.toMap(ShowtimeSeat::getSeatId, Function.identity()));
        Set<UUID> expected = bookingSeats.stream().map(BookingSeat::getSeatId).collect(Collectors.toSet());
        if (!held.keySet().equals(expected)) {
            throw new AppException(ErrorCode.BOOKING_EXPIRED);
        }
        List<Ticket> tickets = new ArrayList<>(bookingSeats.size());
        for (BookingSeat bookingSeat : bookingSeats) {
            ShowtimeSeat seat = held.get(bookingSeat.getSeatId());
            seat.setStatus(ShowtimeSeatStatus.BOOKED);
            Ticket ticket = new Ticket();
            ticket.setCode("TK" + randomCode(12));
            ticket.setQrToken(randomToken());
            ticket.setBooking(booking);
            ticket.setShowtimeSeat(seat);
            ticket.setPrice(bookingSeat.getPrice());
            tickets.add(ticket);
        }
        ticketRepository.saveAll(tickets);
        booking.setStatus(BookingStatus.CONFIRMED);
        booking.setConfirmedAt(now);
        int points = booking.getTotalAmount().divideToIntegralValue(AMOUNT_PER_POINT).intValue();
        if (points > 0) {
            booking.setPointsEarned(points);
            userService.changePoints(booking.getCustomerId(), points);
        }
        bookingRepository.flush();
        eventPublisher.publishEvent(new BookingConfirmedEvent(id, booking.getCustomerId()));
        return toResponse(booking, bookingSeats, bookingProductRepository.findAllByBookingIds(List.of(id)), tickets);
    }

    @Override
    @Transactional
    public void expireOverdue() {
        List<Booking> overdue = bookingRepository.findOverdueForUpdate(Instant.now(), PageRequest.of(0, EXPIRE_BATCH));
        if (overdue.isEmpty()) {
            return;
        }
        releaseHolds(overdue, BookingStatus.EXPIRED);
        log.info("Expired {} pending bookings", overdue.size());
    }

    @Override
    public boolean hasWatched(UUID customerId, UUID movieId) {
        return bookingRepository.hasWatched(customerId, movieId, Instant.now());
    }

    @EventListener
    public void onReviewSaving(ReviewSavingEvent event) {
        if (!hasWatched(event.userId(), event.movieId())) {
            throw new AppException(ErrorCode.MOVIE_NOT_WATCHED);
        }
    }

    @EventListener
    @Transactional
    public void onShowtimeCancelled(ShowtimeCancelledEvent event) {
        // Một truy vấn để không sót đơn
        var bookings = bookingRepository.findAllByShowtimeIdAndStatusIn(event.showtimeId(),
                List.of(BookingStatus.PENDING, BookingStatus.CONFIRMED));
        if (!bookings.isEmpty()) {
            cancelAll(bookings);
        }
    }

    private Booking findPending(UUID id, UUID customerId) {
        return requirePending(findOwn(id, customerId));
    }

    private Booking findOwn(UUID id, UUID customerId) {
        return bookingRepository.findForUpdate(id)
                .filter(b -> Objects.equals(b.getCustomerId(), customerId))
                .orElseThrow(() -> new AppException(ErrorCode.BOOKING_NOT_FOUND));
    }

    private static Booking requirePending(Booking booking) {
        if (booking.getStatus() != BookingStatus.PENDING) {
            throw new AppException(ErrorCode.BOOKING_NOT_PENDING);
        }
        return booking;
    }

    private Booking findHeld(UUID id, UUID customerId) {
        Booking booking = findPending(id, customerId);
        if (!booking.getExpiresAt().isAfter(Instant.now())) {
            throw new AppException(ErrorCode.BOOKING_EXPIRED);
        }
        return booking;
    }

    private void cancelAll(List<Booking> bookings) {
        var confirmed = bookings.stream().filter(b -> b.getStatus() == BookingStatus.CONFIRMED).toList();
        if (!confirmed.isEmpty()) {
            for (Booking booking : confirmed) {
                if (booking.getPointsEarned() > 0) {
                    userService.takeBackPoints(booking.getCustomerId(), booking.getPointsEarned());
                    booking.setPointsEarned(0);
                }
            }
            List<UUID> ids = confirmed.stream().map(Booking::getId).toList();
            ticketRepository.deleteAllByBookingIds(ids);
            eventPublisher.publishEvent(new BookingsCancelledEvent(ids));
        }
        releaseHolds(bookings, BookingStatus.CANCELLED);
    }

    // releaseSeats clear context nên gọi cuối
    private void releaseHolds(List<Booking> bookings, BookingStatus status) {
        bookings.forEach(booking -> booking.setStatus(status));
        bookingExtraService.release(bookings);
        releaseSeats(bookings);
    }

    private void releaseSeats(List<Booking> bookings) {
        showtimeSeatRepository.release(bookings.stream().map(Booking::getId).toList());
    }

    private BookingResponse toResponse(Booking booking) {
        return toResponses(List.of(booking)).getFirst();
    }

    private List<BookingResponse> toResponses(List<Booking> bookings) {
        if (bookings.isEmpty()) {
            return List.of();
        }
        Collection<UUID> ids = bookings.stream().map(Booking::getId).toList();
        Map<UUID, List<BookingSeat>> seats = bookingSeatRepository.findAllByBookingIds(ids).stream()
                .collect(Collectors.groupingBy(s -> s.getBooking().getId()));
        Map<UUID, List<BookingProduct>> products = bookingProductRepository.findAllByBookingIds(ids).stream()
                .collect(Collectors.groupingBy(p -> p.getBooking().getId()));
        Map<UUID, List<Ticket>> tickets = ticketRepository.findAllByBookingIds(ids).stream()
                .collect(Collectors.groupingBy(t -> t.getBooking().getId()));
        return bookings.stream().map(b -> toResponse(b, seats.getOrDefault(b.getId(), List.of()),
                products.getOrDefault(b.getId(), List.of()), tickets.getOrDefault(b.getId(), List.of()))).toList();
    }

    private BookingResponse toResponse(Booking booking, List<BookingSeat> seats, List<BookingProduct> products,
                                       List<Ticket> tickets) {
        List<BookingSeat> ordered = seats.stream().sorted(LABEL_ORDER).toList();
        Map<UUID, Ticket> ticketBySeat = tickets.stream()
                .collect(Collectors.toMap(t -> t.getShowtimeSeat().getSeatId(), Function.identity()));
        List<TicketResponse> ticketResponses = ordered.stream()
                .filter(seat -> ticketBySeat.containsKey(seat.getSeatId()))
                .map(seat -> bookingMapper.toTicketResponse(ticketBySeat.get(seat.getSeatId()), seat.getSeatLabel()))
                .toList();
        return bookingMapper.toResponse(booking, ordered, products, ticketResponses);
    }

    private Map<SeatType, BigDecimal> prices(ShowtimeResponse showtime) {
        return ticketPriceService.resolve(showtime.cinemaId(), showtime.screenType(),
                        LocalDate.ofInstant(showtime.startsAt(), TimeUtils.ZONE)).stream()
                .collect(Collectors.toMap(SeatPriceResponse::seatType, SeatPriceResponse::price,
                        (a, b) -> a, () -> new EnumMap<>(SeatType.class)));
    }

    // Ghế của đơn quá hạn coi như trống dù job chưa nhả
    private static boolean isFree(ShowtimeSeat row, Instant now) {
        return row.getStatus() == ShowtimeSeatStatus.AVAILABLE
                || (row.getStatus() == ShowtimeSeatStatus.HELD && row.getHeldByBooking() != null
                && row.getHeldByBooking().getExpiresAt().isBefore(now));
    }

    private static ShowtimeSeatStatus displayStatus(ShowtimeSeat row, Instant now) {
        if (row == null || isFree(row, now)) {
            return ShowtimeSeatStatus.AVAILABLE;
        }
        return row.getStatus();
    }

    private static String randomCode(int length) {
        StringBuilder code = new StringBuilder(length);
        for (int i = 0; i < length; i++) {
            code.append(CODE_CHARS.charAt(RANDOM.nextInt(CODE_CHARS.length())));
        }
        return code.toString();
    }

    private static String randomToken() {
        byte[] bytes = new byte[32];
        RANDOM.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}
