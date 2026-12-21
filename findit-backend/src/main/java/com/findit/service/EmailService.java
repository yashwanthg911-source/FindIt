package com.findit.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class EmailService {

    @Value("${resend.api.key}")
    private String resendApiKey;

    public void sendPasswordResetEmail(String recipient, String resetLink) {

        String emailText =
            "Hello,\n\n" +
            "We received a request to reset your FindIt account password.\n\n" +
            "Click the link below to reset your password:\n" +
            resetLink + "\n\n" +
            "This link will expire in 15 minutes and can only be used once.\n\n" +
            "If you did not request a password reset, you can safely ignore this email.\n\n" +
            "Regards,\n" +
            "FindIt Team";

        Map<String, Object> emailData = Map.of(
            "from", "FindIt <onboarding@resend.dev>",
            "to", List.of(recipient),
            "subject", "FindIt - Password Reset Request",
            "text", emailText
        );

        RestClient.create()
            .post()
            .uri("https://api.resend.com/emails")
            .header("Authorization", "Bearer " + resendApiKey)
            .header("Content-Type", "application/json")
            .body(emailData)
            .retrieve()
            .toBodilessEntity();
    }
}