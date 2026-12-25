package com.moviebooking.backend.payment.service;

import com.moviebooking.backend.payment.dto.response.PaymentUrlResponse;
import com.moviebooking.backend.payment.dto.response.VnpayIpnResponse;

import java.util.Map;
import java.util.UUID;

public interface PaymentService {

    PaymentUrlResponse createVnpayUrl(UUID bookingId, UUID customerId, String ipAddress);

    VnpayIpnResponse handleVnpayIpn(Map<String, String> params);
}
