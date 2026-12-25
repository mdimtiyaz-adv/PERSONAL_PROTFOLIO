package com.portfolio.api;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.PortfolioApplication;
import com.portfolio.config.ApplicationConfig;
import com.portfolio.config.ContactEmailConfig;
import com.sun.net.httpserver.HttpServer;
import io.javalin.testtools.JavalinTest;
import okhttp3.MediaType;
import okhttp3.RequestBody;
import okhttp3.Response;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.concurrent.atomic.AtomicReference;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ContactControllerTest {
    private static final ObjectMapper JSON = new ObjectMapper();
    private static final MediaType JSON_MEDIA_TYPE = MediaType.get("application/json; charset=utf-8");

    @Test
    void rejectsMissingFieldsWithoutContactingProvider() throws Exception {
        try (ResendStub resend = new ResendStub(200)) {
            JavalinTest.test(application(resend.config()), (server, client) -> {
                try (Response response = send(client,
                        "{\"name\":\"Ada\",\"email\":\"ada@example.com\",\"subject\":\"Hello\"}")) {
                    JsonNode error = JSON.readTree(response.body().string());
                    assertEquals(400, response.code());
                    assertTrue(error.has("error"));
                    assertEquals(
                            "Name, email, subject, and message are required.",
                            error.get("error").asText());
                    assertEquals(0, resend.calls.get());
                }
            });
        }
    }

    @Test
    void returnsServiceUnavailableWhenEmailConfigurationIsMissing() throws Exception {
        JavalinTest.test(application(ContactEmailConfig.unconfigured()), (server, client) -> {
            try (Response response = send(client,
                "{\"name\":\"Ada\",\"email\":\"ada@example.com\",\"subject\":\"Hello\",\"message\":\"Message\"}")) {
                JsonNode error = JSON.readTree(response.body().string());
                assertEquals(503, response.code());
                assertTrue(error.has("error"));
            }
        });
    }

    @Test
    void sendsEscapedContactDetailsExactlyOnceThroughResend() throws Exception {
        try (ResendStub resend = new ResendStub(200)) {
            JavalinTest.test(application(resend.config()), (server, client) -> {
                try (Response response = send(client,
                        "{\"name\":\"<Ada>\",\"email\":\"ada@example.com\",\"subject\":\"<Hello>\",\"message\":\"KTM & Lalitpur\"}")) {
                    JsonNode result = JSON.readTree(response.body().string());
                    JsonNode email = JSON.readTree(resend.requestBody.get());

                    assertEquals(200, response.code());
                    assertTrue(result.get("success").asBoolean());
                    assertEquals(1, resend.calls.get());
                    assertEquals("Bearer test-api-key", resend.authorization.get());
                    assertEquals("Portfolio <portfolio@example.com>", email.get("from").asText());
                    assertEquals("owner@example.com", email.get("to").get(0).asText());
                    assertEquals("<Hello>", email.get("subject").asText());
                    assertTrue(email.get("text").asText().contains("Email: ada@example.com"));
                    assertTrue(email.get("text").asText().contains("KTM & Lalitpur"));
                    assertTrue(email.get("html").asText().contains("&lt;Ada&gt;"));
                    assertTrue(email.get("html").asText().contains("&lt;Hello&gt;"));
                    assertTrue(email.get("html").asText().contains("KTM &amp; Lalitpur"));
                    assertFalse(email.get("html").asText().contains("<Ada>"));
                    assertFalse(email.get("html").asText().contains("<Hello>"));
                }
            });
        }
    }

    @Test
    void mapsProviderRejectionToBadGateway() throws Exception {
        try (ResendStub resend = new ResendStub(422)) {
            JavalinTest.test(application(resend.config()), (server, client) -> {
                try (Response response = send(client,
                        "{\"name\":\"Ada\",\"email\":\"ada@example.com\",\"subject\":\"Hello\",\"message\":\"Message\"}")) {
                    JsonNode error = JSON.readTree(response.body().string());
                    assertEquals(502, response.code());
                    assertTrue(error.has("error"));
                    assertEquals(1, resend.calls.get());
                }
            });
        }
    }

    @Test
    void rejectsMalformedJsonWithBadRequest() {
        JavalinTest.test(application(ContactEmailConfig.unconfigured()), (server, client) -> {
            try (Response response = send(client, "{not-json")) {
                JsonNode error = JSON.readTree(response.body().string());
                assertEquals(400, response.code());
                assertTrue(error.has("error"));
            }
        });
    }

    private static io.javalin.Javalin application(ContactEmailConfig emailConfig) {
        return PortfolioApplication.create(new ApplicationConfig(
                ApplicationConfig.DEFAULT_PORT,
                ApplicationConfig.DEFAULT_CORS_ORIGIN,
                emailConfig));
    }

    private static Response send(io.javalin.testtools.HttpClient client, String body) {
        return client.request("/api/contact", request -> request
                .post(RequestBody.create(body, JSON_MEDIA_TYPE))
                .header("Content-Type", "application/json"));
    }

    private static final class ResendStub implements AutoCloseable {
        private final HttpServer server;
        private final int statusCode;
        private final AtomicInteger calls = new AtomicInteger();
        private final AtomicReference<String> authorization = new AtomicReference<>();
        private final AtomicReference<String> requestBody = new AtomicReference<>();

        private ResendStub(int statusCode) throws IOException {
            this.statusCode = statusCode;
            server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
            server.createContext("/emails", exchange -> {
                calls.incrementAndGet();
                authorization.set(exchange.getRequestHeaders().getFirst("Authorization"));
                requestBody.set(new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8));
                byte[] responseBody = "{}".getBytes(StandardCharsets.UTF_8);
                exchange.sendResponseHeaders(statusCode, responseBody.length);
                try (var output = exchange.getResponseBody()) {
                    output.write(responseBody);
                }
            });
            server.start();
        }

        private ContactEmailConfig config() {
            return new ContactEmailConfig(
                    "test-api-key",
                    "Portfolio <portfolio@example.com>",
                    "owner@example.com",
                    URI.create("http://127.0.0.1:" + server.getAddress().getPort() + "/emails"));
        }

        @Override
        public void close() {
            server.stop(0);
        }
    }
}
