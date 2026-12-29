package com.moviebooking.backend.auth.service.impl;

import com.moviebooking.backend.auth.dto.request.ProfileRequest;
import com.moviebooking.backend.auth.dto.response.UserResponse;
import com.moviebooking.backend.common.exception.AppException;
import com.moviebooking.backend.common.exception.ErrorCode;
import com.moviebooking.backend.common.util.DbUtils;
import com.moviebooking.backend.auth.mapper.UserMapper;
import com.moviebooking.backend.auth.model.User;
import com.moviebooking.backend.auth.repository.UserRepository;
import com.moviebooking.backend.auth.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Override
    @Transactional(readOnly = true)
    public UserResponse getById(UUID id) {
        return userRepository.findById(id)
                .map(userMapper::toResponse)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
    }

    @Override
    @Transactional
    public UserResponse update(UUID id, ProfileRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        userMapper.update(request, user);
        try {
            userRepository.flush();
        } catch (DataIntegrityViolationException e) {
            if (DbUtils.isUniqueViolation(e)) {
                throw new AppException(ErrorCode.PHONE_EXISTED);
            }
            throw e;
        }
        return userMapper.toResponse(user);
    }

    @Override
    @Transactional
    public void changePoints(UUID id, int change) {
        if (userRepository.changePoints(id, change) == 0) {
            throw new AppException(ErrorCode.NOT_ENOUGH_POINTS);
        }
    }

    @Override
    @Transactional
    public void takeBackPoints(UUID id, int points) {
        userRepository.takeBackPoints(id, points);
    }

    @Override
    public UUID getStaffCinemaId(UUID id) {
        return userRepository.findById(id).map(User::getCinemaId)
                .orElseThrow(() -> new AppException(ErrorCode.STAFF_WITHOUT_CINEMA));
    }
}
