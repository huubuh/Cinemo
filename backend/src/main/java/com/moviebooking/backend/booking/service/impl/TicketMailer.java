package com.moviebooking.backend.booking.service.impl;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import com.moviebooking.backend.auth.service.EmailService;
import com.moviebooking.backend.auth.service.UserService;
import com.moviebooking.backend.booking.dto.event.BookingConfirmedEvent;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.TicketResponse;
import com.moviebooking.backend.booking.service.BookingService;
import com.moviebooking.backend.cinema.dto.response.CinemaResponse;
import com.moviebooking.backend.cinema.service.CinemaService;
import com.moviebooking.backend.common.util.TimeUtils;
import com.moviebooking.backend.movie.service.MovieService;
import com.moviebooking.backend.showtime.dto.response.ShowtimeResponse;
import com.moviebooking.backend.showtime.service.ShowtimeService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionalEventListener;
import org.springframework.web.util.HtmlUtils;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.math.BigDecimal;
import java.text.NumberFormat;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Component
@RequiredArgsConstructor
public class TicketMailer {

    private static final int QR_SIZE = 240;
    private static final Locale VIETNAMESE = Locale.of("vi", "VN");
    private static final DateTimeFormatter TIME_FORMAT =
            DateTimeFormatter.ofPattern("HH:mm EEEE, dd/MM/yyyy", VIETNAMESE).withZone(TimeUtils.ZONE);

    private final BookingService bookingService;
    private final ShowtimeService showtimeService;
    private final MovieService movieService;
    private final CinemaService cinemaService;
    private final UserService userService;
    private final EmailService emailService;

    @Async
    @TransactionalEventListener
    public void onBookingConfirmed(BookingConfirmedEvent event) {
        try {
            BookingResponse booking = bookingService.getById(event.bookingId());
            ShowtimeResponse showtime = showtimeService.getById(booking.showtimeId());
            String movie = movieService.getForAdmin(showtime.movieId()).title();
            CinemaResponse cinema = cinemaService.getForAdmin(booking.cinemaId());

            Map<String, byte[]> images = new LinkedHashMap<>();
            for (TicketResponse ticket : booking.tickets()) {
                images.put(ticket.code(), qrPng(ticket.qrToken()));
            }
            emailService.sendHtml(userService.getById(event.customerId()).email(),
                    "Cinemo - Vé xem phim " + movie, html(booking, showtime, movie, cinema), images);
        } catch (Exception e) {
            log.error("Không gửi được vé qua email, đơn {}", event.bookingId(), e);
        }
    }

    private static String html(BookingResponse booking, ShowtimeResponse showtime, String movie,
                               CinemaResponse cinema) {
        String tickets = booking.tickets().stream().map(ticket -> """
                <div style="display:inline-block;width:240px;margin:0 16px 24px 0;text-align:center">
                  <img src="cid:%s" width="240" height="240" alt="Mã QR ghế %s">
                  <div style="font-size:20px;font-weight:bold">Ghế %s</div>
                  <div style="color:#666">%s</div>
                </div>""".formatted(ticket.code(), ticket.seatLabel(), ticket.seatLabel(), ticket.code()))
                .collect(Collectors.joining());
        String products = booking.products().stream()
                .map(p -> "<div>" + p.quantity() + " × " + escape(p.name()) + "</div>")
                .collect(Collectors.joining());
        return """
                <div style="max-width:560px;margin:auto;font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#111">
                  <h1 style="font-size:24px;margin:0 0 8px">%s</h1>
                  <div style="font-weight:bold">%s</div>
                  <div>%s, %s</div>
                  <div style="color:#666;margin-bottom:24px">%s</div>
                  %s
                  <div style="border-top:1px solid #ddd;padding-top:16px">
                    <div>Mã đơn: <b>%s</b></div>
                    %s
                    <div>Tổng tiền: <b>%s</b></div>
                  </div>
                </div>""".formatted(escape(movie), TIME_FORMAT.format(showtime.startsAt()), escape(cinema.name()),
                escape(showtime.roomName()), escape(cinema.address()), tickets, booking.code(), products,
                money(booking.totalAmount()));
    }

    private static String escape(String value) {
        return HtmlUtils.htmlEscape(value, "UTF-8");
    }

    private static String money(BigDecimal amount) {
        return NumberFormat.getIntegerInstance(VIETNAMESE).format(amount) + " ₫";
    }

    private static byte[] qrPng(String content) throws WriterException, IOException {
        BitMatrix matrix = new QRCodeWriter().encode(content, BarcodeFormat.QR_CODE, QR_SIZE, QR_SIZE);
        BufferedImage image = new BufferedImage(QR_SIZE, QR_SIZE, BufferedImage.TYPE_INT_RGB);
        for (int y = 0; y < QR_SIZE; y++) {
            for (int x = 0; x < QR_SIZE; x++) {
                image.setRGB(x, y, matrix.get(x, y) ? 0x000000 : 0xFFFFFF);
            }
        }
        ByteArrayOutputStream png = new ByteArrayOutputStream();
        ImageIO.write(image, "png", png);
        return png.toByteArray();
    }
}
