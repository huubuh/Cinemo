package com.moviebooking.backend.booking.mapper;

import com.moviebooking.backend.booking.dto.response.BookingProductResponse;
import com.moviebooking.backend.booking.dto.response.BookingResponse;
import com.moviebooking.backend.booking.dto.response.BookingSeatResponse;
import com.moviebooking.backend.booking.dto.response.SeatMapItemResponse;
import com.moviebooking.backend.booking.dto.response.TicketResponse;
import com.moviebooking.backend.booking.model.Booking;
import com.moviebooking.backend.booking.model.BookingProduct;
import com.moviebooking.backend.booking.model.BookingSeat;
import com.moviebooking.backend.booking.model.Ticket;
import com.moviebooking.backend.booking.model.enums.ShowtimeSeatStatus;
import com.moviebooking.backend.cinema.dto.response.SeatResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

import java.math.BigDecimal;
import java.util.List;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface BookingMapper {

    @Mapping(target = "couponCode", source = "booking.coupon.code")
    @Mapping(target = "staffName", source = "booking.shift.staffName")
    BookingResponse toResponse(Booking booking, List<BookingSeat> seats, List<BookingProduct> products,
                               List<TicketResponse> tickets);

    @Mapping(target = "name", source = "productName")
    BookingProductResponse toProductResponse(BookingProduct product);

    BookingSeatResponse toSeatResponse(BookingSeat seat);

    TicketResponse toTicketResponse(Ticket ticket, String seatLabel);

    @Mapping(target = "seatId", source = "seat.id")
    @Mapping(target = "status", source = "status")
    SeatMapItemResponse toSeatMapItem(SeatResponse seat, ShowtimeSeatStatus status, BigDecimal price);
}
