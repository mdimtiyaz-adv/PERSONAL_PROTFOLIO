package com.portfolio.api;

import com.portfolio.dto.ErrorResponse;
import io.javalin.Javalin;

public final class ApiErrorHandler {
    private static final System.Logger LOGGER = System.getLogger(ApiErrorHandler.class.getName());

    private ApiErrorHandler() {}

    public static void register(Javalin app) {
        app.error(404, context -> context.json(new ErrorResponse("Not found.")));
        app.exception(Exception.class, (exception, context) -> {
            LOGGER.log(System.Logger.Level.ERROR, "Unhandled API exception", exception);
            context.status(500).json(new ErrorResponse("An unexpected error occurred."));
        });
    }
}
