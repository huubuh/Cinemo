package com.moviebooking.backend.booking.dto.response;

import com.moviebooking.backend.movie.model.enums.AgeRating;

import java.time.Instant;

public record CheckInResponse(String code, String seatLabel, String movieTitle, AgeRating ageRating,
                              String roomName, Instant startsAt, Instant endsAt) {}
