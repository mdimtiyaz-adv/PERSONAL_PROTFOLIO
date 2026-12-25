package com.portfolio.api;

import com.portfolio.PortfolioApplication;
import com.portfolio.config.ApplicationConfig;
import io.javalin.testtools.JavalinTest;
import okhttp3.Response;
import org.junit.jupiter.api.Test;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ApiConfigurationTest {
    private static final String ALLOWED_ORIGIN = "http://localhost:3000";
    private static final String LOOPBACK_ORIGIN = "http://127.0.0.1:3000";

    @Test
    void allowsConfiguredOrigin() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/not-found", request -> request.header("Origin", ALLOWED_ORIGIN))) {
                assertEquals(ALLOWED_ORIGIN, response.header("Access-Control-Allow-Origin"));
            }
        });
    }

    @Test
    void allowsIpv4LoopbackOriginForApiRequestsAndPreflight() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/api/projects", request ->
                    request.header("Origin", LOOPBACK_ORIGIN))) {
                assertEquals(200, response.code());
                assertEquals(LOOPBACK_ORIGIN, response.header("Access-Control-Allow-Origin"));
            }

            try (Response response = client.request("/not-found", request -> request
                    .method("OPTIONS", null)
                    .header("Origin", LOOPBACK_ORIGIN)
                    .header("Access-Control-Request-Method", "POST")
                    .header("Access-Control-Request-Headers", "content-type"))) {
                assertEquals(LOOPBACK_ORIGIN, response.header("Access-Control-Allow-Origin"));
                assertNotNull(response.header("Access-Control-Allow-Methods"));
                assertTrue(response.header("Access-Control-Allow-Methods").contains("POST"));
            }
        });
    }

    @Test
    void rejectsOtherOrigins() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            for (String origin : new String[]{
                    "https://example.com",
                    "http://localhost:3001",
                    "http://127.0.0.1:3001"
            }) {
                try (Response response = client.get("/not-found", request -> request.header("Origin", origin))) {
                    assertFalse(response.headers().names().contains("Access-Control-Allow-Origin"));
                }
            }
        });
    }

    @Test
    void supportsConfiguredOriginPreflight() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.request("/not-found", request -> request
                    .method("OPTIONS", null)
                    .header("Origin", ALLOWED_ORIGIN)
                    .header("Access-Control-Request-Method", "POST")
                    .header("Access-Control-Request-Headers", "content-type"))) {
                assertEquals(ALLOWED_ORIGIN, response.header("Access-Control-Allow-Origin"));
                assertNotNull(response.header("Access-Control-Allow-Methods"));
                assertTrue(response.header("Access-Control-Allow-Methods").contains("POST"));
            }
        });
    }

    @Test
    void allowsConfiguredProductionOrigin() {
        String productionOrigin = "https://portfolio.example.com";
        ApplicationConfig config = ApplicationConfig.fromEnvironment(Map.of(
                "PORT", "10000",
                "FRONTEND_ORIGIN", productionOrigin));

        JavalinTest.test(PortfolioApplication.create(config), (server, client) -> {
            try (Response response = client.get("/api/projects", request ->
                    request.header("Origin", productionOrigin))) {
                assertEquals(200, response.code());
                assertEquals(productionOrigin, response.header("Access-Control-Allow-Origin"));
            }

            for (String localOrigin : new String[]{ALLOWED_ORIGIN, LOOPBACK_ORIGIN}) {
                try (Response response = client.get("/api/projects", request ->
                        request.header("Origin", localOrigin))) {
                    assertFalse(response.headers().names().contains("Access-Control-Allow-Origin"));
                }
            }
        });
    }

    @Test
    void respondsToHealthChecks() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/health")) {
                assertEquals(200, response.code());
                assertNotNull(response.body());
                assertEquals("ok", response.body().string());
            }
        });
    }

    @Test
    void returnsJsonErrorsForUnknownRoutes() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/not-found")) {
                assertEquals(404, response.code());
                assertNotNull(response.body());
                assertTrue(response.body().string().contains("\"error\""));
            }
        });
    }
}
