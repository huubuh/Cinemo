package com.moviebooking.backend.auth.service.impl;

import com.moviebooking.backend.auth.dto.request.AccountStatusRequest;
import com.moviebooking.backend.auth.dto.request.CreateStaffRequest;
import com.moviebooking.backend.auth.dto.request.StaffCinemaRequest;
import com.moviebooking.backend.auth.dto.response.AccountResponse;
import com.moviebooking.backend.auth.mapper.UserMapper;
import com.moviebooking.backend.auth.model.User;
import com.moviebooking.backend.auth.model.enums.AccountStatus;
import com.moviebooking.backend.auth.model.enums.Role;
import com.moviebooking.backend.auth.repository.RefreshTokenRepository;
import com.moviebooking.backend.auth.repository.UserRepository;
import com.moviebooking.backend.auth.repository.UserSpecifications;
import com.moviebooking.backend.auth.service.AccountService;
import com.moviebooking.backend.auth.service.PasswordService;
import com.moviebooking.backend.cinema.service.CinemaService;
import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import com.moviebooking.backend.common.util.TextUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AccountServiceImpl implements AccountService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final UserMapper userMapper;
    private final PasswordService passwordService;
    private final CinemaService cinemaService;

    @Override
    public PageResponse<AccountResponse> list(String q, Role role, Pageable pageable) {
        var page = userRepository.findAll(UserSpecifications.filter(TextUtils.stripToNull(q), role), pageable);
        return PageResponse.of(page, page.getContent().stream().map(userMapper::toAccountResponse).toList());
    }

    @Override
    @Transactional
    public AccountResponse createStaff(CreateStaffRequest request) {
        if (userRepository.findByEmail(request.email()).isPresent()) {
            throw new AppException(ErrorCode.EMAIL_EXISTED);
        }
        ensureCinemaActive(request.cinemaId());
        User user = userMapper.toEntity(request);
        user.setRole(Role.STAFF);
        user.setPasswordHash(passwordService.encode(request.password()));
        // Bỏ qua OTP
        user.setEmailVerified(true);
        try {
            return userMapper.toAccountResponse(userRepository.saveAndFlush(user));
        } catch (DataIntegrityViolationException e) {
            throw new AppException(ErrorCode.EMAIL_EXISTED);
        }
    }

    @Override
    @Transactional
    public AccountResponse assignCinema(UUID id, StaffCinemaRequest request) {
        User user = find(id, request.version());
        if (user.getRole() != Role.STAFF) {
            throw new AppException(ErrorCode.NOT_STAFF_ACCOUNT);
        }
        ensureCinemaActive(request.cinemaId());
        user.setCinemaId(request.cinemaId());
        userRepository.flush();
        return userMapper.toAccountResponse(user);
    }

    @Override
    @Transactional
    public AccountResponse setStatus(UUID id, AccountStatusRequest request) {
        User user = find(id, request.version());
        if (user.getRole() == Role.ADMIN) {
            throw new AppException(ErrorCode.ADMIN_NOT_LOCKABLE);
        }
        user.setStatus(request.status());
        userRepository.flush();
        if (request.status() == AccountStatus.LOCKED) {
            refreshTokenRepository.revokeAllByUserId(id, Instant.now());
        }
        return userMapper.toAccountResponse(user);
    }

    private User find(UUID id, Long version) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        user.checkVersion(version);
        return user;
    }

    // Rạp ngừng hoạt động thì ném lỗi
    private void ensureCinemaActive(UUID cinemaId) {
        cinemaService.getById(cinemaId);
    }
}
