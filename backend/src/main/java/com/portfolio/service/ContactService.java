package com.portfolio.service;

import com.portfolio.config.ContactEmailConfig;
import com.portfolio.dto.ContactRequest;
import java.util.Objects;

public class ContactService {
    private static final String REQUIRED_FIELDS_MESSAGE = "Name, email, subject, and message are required.";

    private final ContactEmailConfig emailConfig;
    private final EmailSender emailSender;

    public ContactService(ContactEmailConfig emailConfig, EmailSender emailSender) {
        this.emailConfig = Objects.requireNonNull(emailConfig);
        this.emailSender = Objects.requireNonNull(emailSender);
    }

    public void submit(ContactRequest request) {
        if (request == null
                || !isPresent(request.name())
                || !isPresent(request.email())
                || !isPresent(request.subject())
                || !isPresent(request.message())) {
            throw new ContactValidationException(REQUIRED_FIELDS_MESSAGE);
        }
        if (!emailConfig.isConfigured()) {
            throw new ContactConfigurationException("The email service is not configured on the server.");
        }

        emailSender.send(new ContactRequest(
                request.name().trim(),
                request.email().trim(),
                request.subject().trim(),
                request.message().trim()));
    }

    private static boolean isPresent(String value) {
        return value != null && !value.isBlank();
    }
}
