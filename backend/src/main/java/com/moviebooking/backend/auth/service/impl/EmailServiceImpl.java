package com.moviebooking.backend.auth.service.impl;

import com.moviebooking.backend.auth.model.EmailOtp;
import com.moviebooking.backend.auth.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.mail.autoconfigure.MailProperties;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.stereotype.Service;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService {
    private final JavaMailSender mailSender;
    private final MailProperties mailProperties;

    @Override
    public void sendOtp(String email, String otp, String purpose) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(mailProperties.getUsername());
        message.setTo(email);
        message.setSubject("Cinemo - Mã OTP " + purpose);
        message.setText("Mã OTP " + purpose + " của bạn là: " + otp
                + "\nMã có hiệu lực trong " + EmailOtp.TTL.toMinutes() + " phút và chỉ sử dụng được một lần."
                + "\nNếu bạn không yêu cầu " + purpose + ", hãy bỏ qua email này.");
        mailSender.send(message);
    }

    @Override
    public void sendHtml(String email, String subject, String html, Map<String, byte[]> images) {
        mailSender.send(mime -> {
            MimeMessageHelper message = new MimeMessageHelper(mime, true, "UTF-8");
            message.setFrom(mailProperties.getUsername());
            message.setTo(email);
            message.setSubject(subject);
            message.setText(html, true);
            for (var image : images.entrySet()) {
                message.addInline(image.getKey(), new ByteArrayResource(image.getValue()), "image/png");
            }
        });
    }
}
