package com.portfolio.config;

import org.junit.jupiter.api.Test;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ApplicationConfigTest {
    @Test
    void usesLocalDefaultsWhenDeploymentVariablesAreAbsent() {
        ApplicationConfig config = ApplicationConfig.fromEnvironment(Map.of());

        assertEquals(ApplicationConfig.DEFAULT_PORT, config.port());
        assertEquals(ApplicationConfig.DEFAULT_CORS_ORIGIN, config.corsAllowedOrigin());
    }

    @Test
    void readsPlatformPortAndNormalizesFrontendOrigin() {
        ApplicationConfig config = ApplicationConfig.fromEnvironment(Map.of(
                "PORT", "10000",
                "FRONTEND_ORIGIN", " https://portfolio.example.com/ "));

        assertEquals(10_000, config.port());
        assertEquals("https://portfolio.example.com", config.corsAllowedOrigin());
    }

    @Test
    void rejectsInvalidPortAndNonOriginCorsValues() {
        assertThrows(
                IllegalArgumentException.class,
                () -> ApplicationConfig.fromEnvironment(Map.of("PORT", "not-a-port")));
        assertThrows(
                IllegalArgumentException.class,
                () -> ApplicationConfig.fromEnvironment(Map.of("PORT", "70000")));
        assertThrows(
                IllegalArgumentException.class,
                () -> ApplicationConfig.fromEnvironment(Map.of("FRONTEND_ORIGIN", "https://portfolio.example.com/path")));
        assertThrows(
                IllegalArgumentException.class,
                () -> ApplicationConfig.fromEnvironment(Map.of("FRONTEND_ORIGIN", "*")));
    }
}
