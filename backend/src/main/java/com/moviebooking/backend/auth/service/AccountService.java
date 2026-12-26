package com.moviebooking.backend.auth.service;

import com.moviebooking.backend.auth.dto.request.AccountStatusRequest;
import com.moviebooking.backend.auth.dto.request.CreateStaffRequest;
import com.moviebooking.backend.auth.dto.request.StaffCinemaRequest;
import com.moviebooking.backend.auth.dto.response.AccountResponse;
import com.moviebooking.backend.auth.model.enums.Role;
import com.moviebooking.backend.common.dto.response.PageResponse;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface AccountService {

    PageResponse<AccountResponse> list(String q, Role role, Pageable pageable);

    AccountResponse createStaff(CreateStaffRequest request);

    AccountResponse assignCinema(UUID id, StaffCinemaRequest request);

    AccountResponse setStatus(UUID id, AccountStatusRequest request);
}
