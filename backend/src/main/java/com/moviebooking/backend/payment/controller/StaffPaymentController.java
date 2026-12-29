package com.moviebooking.backend.payment.controller;

import com.moviebooking.backend.common.dto.response.ApiResponse;
import com.moviebooking.backend.payment.dto.response.PaymentUrlResponse;
import com.moviebooking.backend.payment.service.PaymentService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/staff/bookings/{code}/vnpay")
@RequiredArgsConstructor
public class StaffPaymentController {

    private final PaymentService paymentService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PaymentUrlResponse> createUrl(@AuthenticationPrincipal Jwt jwt, @PathVariable String code,
                                                     HttpServletRequest http) {
        return ApiResponse.<PaymentUrlResponse>builder()
                .result(paymentService.createCounterVnpayUrl(code, UUID.fromString(jwt.getSubject()),
                        http.getRemoteAddr())).build();
    }
}
