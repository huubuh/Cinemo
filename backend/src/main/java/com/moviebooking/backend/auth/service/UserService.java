package com.moviebooking.backend.auth.service;

import com.moviebooking.backend.auth.dto.request.ProfileRequest;
import com.moviebooking.backend.auth.dto.response.UserResponse;
import java.util.UUID;

public interface UserService {

    UserResponse getById(UUID id);

    UserResponse update(UUID id, ProfileRequest request);

    // Số âm là tiêu điểm
    void changePoints(UUID id, int change);

    // Khách có thể đã tiêu bớt điểm
    void takeBackPoints(UUID id, int points);

    UUID getStaffCinemaId(UUID id);
}
