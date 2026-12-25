package com.portfolio;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.api.ApiErrorHandler;
import com.portfolio.api.ContactController;
import com.portfolio.api.ProjectController;
import com.portfolio.api.SkillController;
import com.portfolio.config.ApplicationConfig;
import com.portfolio.config.CorsConfig;
import com.portfolio.service.ContactService;
import com.portfolio.service.ProjectService;
import com.portfolio.service.ResendEmailClient;
import com.portfolio.service.SkillService;
import io.javalin.Javalin;

public final class PortfolioApplication {
    private PortfolioApplication() {}

    public static Javalin create(ApplicationConfig config) {
        Javalin app = Javalin.create(
                javalinConfig -> CorsConfig.configure(javalinConfig, config.corsAllowedOrigin()));
        app.get("/health", context -> context.result("ok"));
        ApiErrorHandler.register(app);
        new ProjectController(new ProjectService()).register(app);
        new SkillController(new SkillService()).register(app);
        new ContactController(
                new ContactService(
                        config.contactEmailConfig(),
                        new ResendEmailClient(config.contactEmailConfig())),
                new ObjectMapper()).register(app);
        return app;
    }
}
