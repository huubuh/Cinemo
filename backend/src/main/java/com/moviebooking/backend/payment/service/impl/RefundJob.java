package com.moviebooking.backend.payment.service.impl;

import com.moviebooking.backend.payment.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class RefundJob {

    private final PaymentService paymentService;

    @Scheduled(fixedDelay = 60_000)
    public void sendPendingRefunds() {
        paymentService.sendPendingRefunds();
    }
}
