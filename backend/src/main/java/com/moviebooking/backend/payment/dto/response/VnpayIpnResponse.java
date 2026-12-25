package com.moviebooking.backend.payment.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

// Tên trường do VNPAY quy định
public record VnpayIpnResponse(@JsonProperty("RspCode") String rspCode,
                               @JsonProperty("Message") String message) {}
