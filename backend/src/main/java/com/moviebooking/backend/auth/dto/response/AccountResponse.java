package com.moviebooking.backend.auth.dto.response;

import com.moviebooking.backend.auth.model.enums.AccountStatus;
import com.moviebooking.backend.auth.model.enums.Role;

import java.util.UUID;

public record AccountResponse(UUID id, String email, String fullName, Role role, AccountStatus status,
                              UUID cinemaId, Long version) {}
