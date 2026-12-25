package com.portfolio.service;

import com.portfolio.dto.ProjectResponse;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ProjectServiceTest {
    private final ProjectService projectService = new ProjectService();

    @Test
    void returnsImmutableProjectResponsesWithUniqueIds() {
        List<ProjectResponse> projects = projectService.listProjects();

        assertEquals(6, projects.size());
        assertEquals(6, projects.stream().map(ProjectResponse::id).distinct().count());
        assertThrows(UnsupportedOperationException.class, () -> projects.add(projects.get(0)));
    }

    @Test
    void filtersFeaturedProjectsAndSupportsSlugLookup() {
        List<ProjectResponse> featured = projectService.listFeaturedProjects();

        assertEquals(3, featured.size());
        assertTrue(featured.stream().allMatch(ProjectResponse::featured));
        assertTrue(projectService.findProject("aapat-saathi").isPresent());
        assertFalse(projectService.findProject("unknown-project").isPresent());
    }
}
