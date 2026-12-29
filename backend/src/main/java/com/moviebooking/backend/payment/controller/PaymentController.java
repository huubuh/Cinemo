package com.moviebooking.backend.payment.controller;

import com.moviebooking.backend.common.dto.response.ApiResponse;
import com.moviebooking.backend.payment.dto.request.VnpayPaymentRequest;
import com.moviebooking.backend.payment.dto.response.PaymentUrlResponse;
import com.moviebooking.backend.payment.dto.response.RefundResponse;
import com.moviebooking.backend.payment.dto.response.VnpayIpnResponse;
import com.moviebooking.backend.payment.service.PaymentService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/payments/vnpay")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PaymentUrlResponse> createUrl(@AuthenticationPrincipal Jwt jwt,
                                                     @Valid @RequestBody VnpayPaymentRequest request,
                                                     HttpServletRequest http) {
        return ApiResponse.<PaymentUrlResponse>builder()
                .result(paymentService.createVnpayUrl(request.bookingId(), UUID.fromString(jwt.getSubject()),
                        http.getRemoteAddr())).build();
    }

    @PostMapping("/{bookingId}/check")
    public ApiResponse<Void> check(@PathVariable UUID bookingId) {
        paymentService.checkVnpay(bookingId);
        return ApiResponse.<Void>builder().build();
    }

    @GetMapping("/refunds")
    public ApiResponse<List<RefundResponse>> listMyRefunds(@AuthenticationPrincipal Jwt jwt,
                                                           @RequestParam UUID bookingId) {
        return ApiResponse.<List<RefundResponse>>builder()
                .result(paymentService.listMyRefunds(bookingId, UUID.fromString(jwt.getSubject()))).build();
    }

    @GetMapping("/ipn")
    public VnpayIpnResponse ipn(@RequestParam Map<String, String> params) {
        return paymentService.handleVnpayIpn(params);
    }
}
