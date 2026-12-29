package com.moviebooking.backend.payment.service;

import com.moviebooking.backend.common.dto.response.PageResponse;
import com.moviebooking.backend.payment.dto.response.AdminRefundResponse;
import com.moviebooking.backend.payment.dto.response.PaymentUrlResponse;
import com.moviebooking.backend.payment.dto.response.RefundResponse;
import com.moviebooking.backend.payment.dto.response.VnpayIpnResponse;
import com.moviebooking.backend.payment.model.enums.RefundStatus;

import java.util.List;
import java.util.Map;
import java.util.UUID;

public interface PaymentService {

    PaymentUrlResponse createVnpayUrl(UUID bookingId, UUID customerId, String ipAddress);

    // Khách tại quầy quét mã để trả
    PaymentUrlResponse createCounterVnpayUrl(String bookingCode, UUID staffId, String ipAddress);

    VnpayIpnResponse handleVnpayIpn(Map<String, String> params);

    void checkVnpay(UUID bookingId);

    List<RefundResponse> listMyRefunds(UUID bookingId, UUID customerId);

    PageResponse<AdminRefundResponse> listRefunds(String q, RefundStatus status, int page, int size);

    void retryRefund(UUID id);

    void sendPendingRefunds();
}
