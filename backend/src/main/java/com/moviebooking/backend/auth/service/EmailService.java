package com.moviebooking.backend.auth.service;

import java.util.Map;

public interface EmailService {
    void sendOtp(String email, String otp, String purpose);

    // images: cid -> PNG
    void sendHtml(String email, String subject, String html, Map<String, byte[]> images);
}
