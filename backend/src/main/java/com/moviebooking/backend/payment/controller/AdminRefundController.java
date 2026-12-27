package com.moviebooking.backend.payment.controller;

import com.moviebooking.backend.common.dto.response.ApiResponse;
import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.payment.dto.response.AdminRefundResponse;
import com.moviebooking.backend.payment.model.enums.RefundStatus;
import com.moviebooking.backend.payment.service.PaymentService;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping("/admin/refunds")
@RequiredArgsConstructor
public class AdminRefundController {

    private final PaymentService paymentService;

    @GetMapping
    public ApiResponse<PageResponse<AdminRefundResponse>> list(
            @RequestParam(required = false) @Size(max = 255) String q,
            @RequestParam(required = false) RefundStatus status,
            @RequestParam(defaultValue = "0") @Min(0) @Max(10000) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size) {
        return ApiResponse.<PageResponse<AdminRefundResponse>>builder()
                .result(paymentService.listRefunds(q, status, page, size)).build();
    }

    @PostMapping("/{id}/retry")
    public ApiResponse<Void> retry(@PathVariable UUID id) {
        paymentService.retryRefund(id);
        return ApiResponse.<Void>builder().build();
    }
}
