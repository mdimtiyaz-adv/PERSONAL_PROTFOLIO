package com.portfolio.api;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.dto.ContactRequest;
import com.portfolio.dto.ContactResponse;
import com.portfolio.dto.ErrorResponse;
import com.portfolio.service.ContactConfigurationException;
import com.portfolio.service.ContactService;
import com.portfolio.service.ContactValidationException;
import com.portfolio.service.EmailProviderRejectedException;
import io.javalin.Javalin;
import io.javalin.http.Context;

public final class ContactController {
    private static final String INVALID_JSON_MESSAGE = "The request body must be valid JSON.";

    private final ContactService contactService;
    private final ObjectMapper objectMapper;

    public ContactController(ContactService contactService, ObjectMapper objectMapper) {
        this.contactService = contactService;
        this.objectMapper = objectMapper;
    }

    public void register(Javalin app) {
        app.post("/api/contact", this::submit);
    }

    private void submit(Context context) {
        final JsonNode body;
        try {
            body = objectMapper.readTree(context.body());
        } catch (JsonProcessingException exception) {
            context.status(400).json(new ErrorResponse(INVALID_JSON_MESSAGE));
            return;
        }

        ContactRequest request = body == null || !body.isObject()
                ? null
                : new ContactRequest(
                        textField(body, "name"),
                        textField(body, "email"),
                        textField(body, "subject"),
                        textField(body, "message"));

        try {
            contactService.submit(request);
            context.json(new ContactResponse(true));
        } catch (ContactValidationException exception) {
            context.status(400).json(new ErrorResponse(exception.getMessage()));
        } catch (ContactConfigurationException exception) {
            context.status(503).json(new ErrorResponse(exception.getMessage()));
        } catch (EmailProviderRejectedException exception) {
            context.status(502).json(new ErrorResponse(exception.getMessage()));
        }
    }

    private static String textField(JsonNode body, String field) {
        JsonNode value = body.get(field);
        return value != null && value.isTextual() ? value.textValue() : null;
    }
}
