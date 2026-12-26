package com.moviebooking.backend.auth.controller;

import com.moviebooking.backend.auth.dto.request.AccountStatusRequest;
import com.moviebooking.backend.auth.dto.request.CreateStaffRequest;
import com.moviebooking.backend.auth.dto.request.StaffCinemaRequest;
import com.moviebooking.backend.auth.dto.response.AccountResponse;
import com.moviebooking.backend.auth.model.enums.Role;
import com.moviebooking.backend.auth.service.AccountService;
import com.moviebooking.backend.common.dto.response.ApiResponse;
import com.moviebooking.backend.common.dto.response.PageResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/admin/accounts")
@RequiredArgsConstructor
public class AdminAccountController {

    private final AccountService accountService;

    @GetMapping
    public ApiResponse<PageResponse<AccountResponse>> list(
            @RequestParam(required = false) @Size(max = 255) String q,
            @RequestParam(required = false) Role role,
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size) {
        return ApiResponse.<PageResponse<AccountResponse>>builder()
                .result(accountService.list(q, role, PageRequest.of(page, size, Sort.by("fullName", "id")))).build();
    }

    @PostMapping("/staff")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<AccountResponse> createStaff(@Valid @RequestBody CreateStaffRequest request) {
        return ApiResponse.<AccountResponse>builder().result(accountService.createStaff(request)).build();
    }

    @PatchMapping("/{id}/cinema")
    public ApiResponse<AccountResponse> assignCinema(@PathVariable UUID id,
            @Valid @RequestBody StaffCinemaRequest request) {
        return ApiResponse.<AccountResponse>builder().result(accountService.assignCinema(id, request)).build();
    }

    @PatchMapping("/{id}/status")
    public ApiResponse<AccountResponse> setStatus(@PathVariable UUID id,
            @Valid @RequestBody AccountStatusRequest request) {
        return ApiResponse.<AccountResponse>builder().result(accountService.setStatus(id, request)).build();
    }
}
