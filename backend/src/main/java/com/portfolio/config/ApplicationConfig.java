package com.portfolio.config;

import java.net.URI;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;

public record ApplicationConfig(int port, String corsAllowedOrigin, ContactEmailConfig contactEmailConfig) {
    public static final int DEFAULT_PORT = 7070;
    public static final String DEFAULT_CORS_ORIGIN = "http://localhost:3000";

    public ApplicationConfig {
        if (port < 1 || port > 65_535) {
            throw new IllegalArgumentException("Port must be between 1 and 65535");
        }
        corsAllowedOrigin = normalizeCorsOrigin(corsAllowedOrigin);
        if (contactEmailConfig == null) {
            throw new IllegalArgumentException("Contact email configuration is required");
        }
    }

    public static ApplicationConfig defaults() {
        return new ApplicationConfig(DEFAULT_PORT, DEFAULT_CORS_ORIGIN, ContactEmailConfig.unconfigured());
    }

    public static ApplicationConfig fromEnvironment() {
        return fromEnvironment(System.getenv());
    }

    public static ApplicationConfig fromEnvironment(Map<String, String> environment) {
        Objects.requireNonNull(environment, "environment");
        return new ApplicationConfig(
                portFromEnvironment(environment.get("PORT")),
                environment.getOrDefault("FRONTEND_ORIGIN", DEFAULT_CORS_ORIGIN),
                ContactEmailConfig.fromEnvironment(environment));
    }

    private static int portFromEnvironment(String configuredPort) {
        if (configuredPort == null) {
            return DEFAULT_PORT;
        }
        try {
            return Integer.parseInt(configuredPort.trim());
        } catch (NumberFormatException exception) {
            throw new IllegalArgumentException("PORT must be a valid integer.", exception);
        }
    }

    private static String normalizeCorsOrigin(String origin) {
        if (origin == null || origin.isBlank()) {
            throw new IllegalArgumentException("CORS allowed origin is required");
        }

        final URI parsedOrigin;
        try {
            parsedOrigin = URI.create(origin.trim());
        } catch (IllegalArgumentException exception) {
            throw new IllegalArgumentException("CORS allowed origin must be a valid HTTP(S) origin.", exception);
        }

        String scheme = parsedOrigin.getScheme();
        if (scheme == null
                || (!scheme.equalsIgnoreCase("http") && !scheme.equalsIgnoreCase("https"))
                || parsedOrigin.getHost() == null
                || parsedOrigin.getUserInfo() != null
                || (parsedOrigin.getRawPath() != null
                        && !parsedOrigin.getRawPath().isEmpty()
                        && !parsedOrigin.getRawPath().equals("/"))
                || parsedOrigin.getRawQuery() != null
                || parsedOrigin.getRawFragment() != null) {
            throw new IllegalArgumentException("CORS allowed origin must be a valid HTTP(S) origin.");
        }

        return scheme.toLowerCase(Locale.ROOT) + "://" + parsedOrigin.getRawAuthority();
    }
}
