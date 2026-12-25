package com.portfolio.api;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.portfolio.PortfolioApplication;
import com.portfolio.config.ApplicationConfig;
import io.javalin.testtools.JavalinTest;
import okhttp3.Response;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ProjectControllerTest {
    private static final ObjectMapper JSON = new ObjectMapper();

    @Test
    void listsProjectsWithStableIdsAndCaseStudies() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/api/projects")) {
                JsonNode projects = JSON.readTree(response.body().string());

                assertEquals(200, response.code());
                assertEquals(6, projects.size());
                assertEquals("aapat-saathi", projects.get(0).get("id").asText());
                assertEquals("Aapat saathi", projects.get(0).get("title").asText());
                assertTrue(projects.get(0).get("caseStudy").get("features").size() > 0);
            }
        });
    }

    @Test
    void findsProjectBySlugAndOmitsAbsentDemo() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/api/projects/hospital-management-system")) {
                JsonNode project = JSON.readTree(response.body().string());

                assertEquals(200, response.code());
                assertEquals("Hospital management system", project.get("title").asText());
                assertFalse(project.has("demo"));
            }
        });
    }

    @Test
    void returnsJsonNotFoundForUnknownSlug() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/api/projects/unknown-project")) {
                JsonNode error = JSON.readTree(response.body().string());

                assertEquals(404, response.code());
                assertTrue(error.has("error"));
            }
        });
    }

    @Test
    void listsOnlyFeaturedProjects() {
        JavalinTest.test(PortfolioApplication.create(ApplicationConfig.defaults()), (server, client) -> {
            try (Response response = client.get("/api/projects/featured")) {
                JsonNode projects = JSON.readTree(response.body().string());

                assertEquals(200, response.code());
                assertEquals(3, projects.size());
                assertTrue(projects.findValues("featured").stream().allMatch(JsonNode::asBoolean));
            }
        });
    }
}
