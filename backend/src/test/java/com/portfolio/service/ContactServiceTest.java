package com.portfolio.service;

import com.portfolio.config.ContactEmailConfig;
import com.portfolio.dto.ContactRequest;
import org.junit.jupiter.api.Test;

import java.net.URI;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ContactServiceTest {
    private static final ContactEmailConfig CONFIG = new ContactEmailConfig(
            "test-key",
            "sender@example.com",
            "recipient@example.com",
            URI.create("https://api.resend.com/emails"));

    @Test
    void trimsAndSendsAValidContactRequestOnce() {
        AtomicInteger sendCount = new AtomicInteger();
        AtomicReference<ContactRequest> sentRequest = new AtomicReference<>();
        ContactService service = new ContactService(CONFIG, request -> {
            sendCount.incrementAndGet();
            sentRequest.set(request);
        });

        service.submit(new ContactRequest(
                " Ada ",
                " ada@example.com ",
                " Project inquiry ",
                " I would like to work together. "));

        assertEquals(1, sendCount.get());
        assertEquals(
                new ContactRequest(
                        "Ada",
                        "ada@example.com",
                        "Project inquiry",
                        "I would like to work together."),
                sentRequest.get());
    }

    @Test
    void rejectsMissingFieldsBeforeCallingEmailSender() {
        AtomicInteger sendCount = new AtomicInteger();
        ContactService service = new ContactService(CONFIG, request -> sendCount.incrementAndGet());

        assertThrows(ContactValidationException.class,
                () -> service.submit(new ContactRequest("Ada", "ada@example.com", " ", "Message")));
        assertEquals(0, sendCount.get());
    }

    @Test
    void rejectsMissingConfigurationBeforeCallingEmailSender() {
        AtomicInteger sendCount = new AtomicInteger();
        ContactService service = new ContactService(ContactEmailConfig.unconfigured(), request -> sendCount.incrementAndGet());

        assertThrows(ContactConfigurationException.class,
                () -> service.submit(new ContactRequest(
                        "Ada", "ada@example.com", "Hello", "Message")));
        assertEquals(0, sendCount.get());
    }
}
