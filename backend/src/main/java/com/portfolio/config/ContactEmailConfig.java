package com.portfolio.config;

import java.net.URI;
import java.util.Map;

public record ContactEmailConfig(String apiKey, String fromEmail, String toEmail, URI resendEndpoint) {
    private static final URI DEFAULT_RESEND_ENDPOINT = URI.create("https://api.resend.com/emails");

    public static ContactEmailConfig fromEnvironment() {
        return fromEnvironment(System.getenv());
    }

    static ContactEmailConfig fromEnvironment(Map<String, String> environment) {
        return new ContactEmailConfig(
                environment.get("RESEND_API_KEY"),
                environment.get("RESEND_FROM_EMAIL"),
                environment.get("CONTACT_TO_EMAIL"),
                resendEndpointFromEnvironment(environment.get("RESEND_API_URL")));
    }

    public static ContactEmailConfig unconfigured() {
        return new ContactEmailConfig(null, null, null, DEFAULT_RESEND_ENDPOINT);
    }

    public boolean isConfigured() {
        return isPresent(apiKey) && isPresent(fromEmail) && isPresent(toEmail) && resendEndpoint != null;
    }

    private static boolean isPresent(String value) {
        return value != null && !value.isBlank();
    }

    private static URI resendEndpointFromEnvironment(String configuredEndpoint) {
        return configuredEndpoint == null || configuredEndpoint.isBlank()
                ? DEFAULT_RESEND_ENDPOINT
                : URI.create(configuredEndpoint.trim());
    }
}
