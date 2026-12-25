package com.portfolio.config;

import io.javalin.config.JavalinConfig;

public final class CorsConfig {
    private static final String LOOPBACK_CORS_ORIGIN = "http://127.0.0.1:3000";

    private CorsConfig() {}

    public static void configure(JavalinConfig config, String allowedOrigin) {
        String alternateLocalOrigin = switch (allowedOrigin) {
            case ApplicationConfig.DEFAULT_CORS_ORIGIN -> LOOPBACK_CORS_ORIGIN;
            case LOOPBACK_CORS_ORIGIN -> ApplicationConfig.DEFAULT_CORS_ORIGIN;
            default -> null;
        };

        config.bundledPlugins.enableCors(cors -> {
            if (alternateLocalOrigin == null) {
                cors.addRule(rule -> rule.allowHost(allowedOrigin));
            } else {
                cors.addRule(rule -> rule.allowHost(allowedOrigin, alternateLocalOrigin));
            }
        });
    }
}
