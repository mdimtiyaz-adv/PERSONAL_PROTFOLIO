package com.portfolio.api;

import com.portfolio.dto.ErrorResponse;
import com.portfolio.service.ProjectService;
import io.javalin.Javalin;

public final class ProjectController {
    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    public void register(Javalin app) {
        app.get("/api/projects", context -> context.json(projectService.listProjects()));
        app.get("/api/projects/featured", context -> context.json(projectService.listFeaturedProjects()));
        app.get("/api/projects/{id}", context -> projectService.findProject(context.pathParam("id"))
                .ifPresentOrElse(
                        context::json,
                        () -> context.status(404).json(new ErrorResponse("Project not found."))));
    }
}
