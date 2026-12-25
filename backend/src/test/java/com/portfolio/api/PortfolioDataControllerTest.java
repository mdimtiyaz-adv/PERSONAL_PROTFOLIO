package com.portfolio.api;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.PortfolioApplication;
import com.portfolio.config.ApplicationConfig;
import io.javalin.testtools.JavalinTest;
import okhttp3.Response;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PortfolioDataControllerTest {
    private static final ObjectMapper JSON = new ObjectMapper();

    @Test
    void returnsSkillGroupsAndItems() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/api/skills")) {
                JsonNode skills = JSON.readTree(response.body().string());

                assertEquals(200, response.code());
                assertEquals(4, skills.size());
                assertEquals("frontend", skills.get(0).get("name").asText());
                assertTrue(skills.get(0).get("items").toString().contains("React"));
            }
        });
    }
}
