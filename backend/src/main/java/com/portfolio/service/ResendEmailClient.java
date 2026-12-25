package com.portfolio.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.config.ContactEmailConfig;
import com.portfolio.dto.ContactRequest;

import java.io.IOException;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.List;
import java.util.Map;

public class ResendEmailClient implements EmailSender {
    private static final Duration REQUEST_TIMEOUT = Duration.ofSeconds(10);

    private final ContactEmailConfig config;
    private final HttpClient httpClient;
    private final ObjectMapper objectMapper;

    public ResendEmailClient(ContactEmailConfig config) {
        this(config, HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build(), new ObjectMapper());
    }

    ResendEmailClient(ContactEmailConfig config, HttpClient httpClient, ObjectMapper objectMapper) {
        this.config = config;
        this.httpClient = httpClient;
        this.objectMapper = objectMapper;
    }

    @Override
    public void send(ContactRequest contact) {
        String requestBody = createRequestBody(contact);
        HttpRequest request = HttpRequest.newBuilder(config.resendEndpoint())
                .timeout(REQUEST_TIMEOUT)
                .header("Authorization", "Bearer " + config.apiKey())
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(requestBody))
                .build();

        try {
            HttpResponse<Void> response = httpClient.send(request, HttpResponse.BodyHandlers.discarding());
            if (response.statusCode() < 200 || response.statusCode() >= 300) {
                throw new EmailProviderRejectedException();
            }
        } catch (InterruptedException exception) {
            Thread.currentThread().interrupt();
            throw new EmailDeliveryException("The email delivery request was interrupted.", exception);
        } catch (IOException exception) {
            throw new EmailDeliveryException("The email delivery request failed.", exception);
        }
    }

    private String createRequestBody(ContactRequest contact) {
        String text = String.join(
                "\n",
                "New portfolio contact message",
                "",
                "Name: " + contact.name(),
                "Email: " + contact.email(),
                "Subject: " + contact.subject(),
                "",
                "Message:",
                contact.message());
        String html = "<h2>New portfolio contact message</h2>"
                + "<p><strong>Name:</strong> " + escapeHtml(contact.name()) + "</p>"
                + "<p><strong>Email:</strong> " + escapeHtml(contact.email()) + "</p>"
                + "<p><strong>Subject:</strong> " + escapeHtml(contact.subject()) + "</p>"
                + "<p><strong>Message:</strong><br>"
                + escapeHtml(contact.message()).replace("\n", "<br>") + "</p>";
        Map<String, Object> body = Map.of(
                "from", config.fromEmail(),
                "to", List.of(config.toEmail()),
                "subject", contact.subject(),
                "text", text,
                "html", html);
        try {
            return objectMapper.writeValueAsString(body);
        } catch (JsonProcessingException exception) {
            throw new EmailDeliveryException("Unable to encode the email request.", exception);
        }
    }

    private static String escapeHtml(String value) {
        return value.replace("&", "&amp;")
                .replace("<", "&lt;")
                .replace(">", "&gt;")
                .replace("\"", "&quot;")
                .replace("'", "&#039;");
    }
}
