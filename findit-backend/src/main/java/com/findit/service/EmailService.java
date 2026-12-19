package com.findit.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${app.mail.from}")
    private String fromEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendPasswordResetEmail(String recipient, String resetLink) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom(fromEmail);
        message.setTo(recipient);
        message.setSubject("FindIt - Password Reset Request");

        message.setText(
            "Hello,\n\n" +
            "We received a request to reset your FindIt account password.\n\n" +
            "Click the link below to reset your password:\n" +
            resetLink + "\n\n" +
            "This link will expire in 15 minutes and can only be used once.\n\n" +
            "If you did not request a password reset, you can safely ignore this email.\n\n" +
            "Regards,\n" +
            "FindIt Team"
        );

        mailSender.send(message);
    }
}