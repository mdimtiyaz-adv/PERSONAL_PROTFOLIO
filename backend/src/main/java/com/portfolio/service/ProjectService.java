package com.portfolio.service;

import com.portfolio.data.PortfolioData;
import com.portfolio.dto.CaseStudyResponse;
import com.portfolio.dto.ProjectResponse;
import com.portfolio.model.Project;
import java.util.List;
import java.util.Optional;

public class ProjectService {
    public List<ProjectResponse> listProjects() {
        return PortfolioData.projects().stream().map(ProjectService::toResponse).toList();
    }

    public Optional<ProjectResponse> findProject(String id) {
        return PortfolioData.projects().stream()
                .filter(project -> project.id().equals(id))
                .findFirst()
                .map(ProjectService::toResponse);
    }

    public List<ProjectResponse> listFeaturedProjects() {
        return PortfolioData.projects().stream()
                .filter(Project::featured)
                .map(ProjectService::toResponse)
                .toList();
    }

    private static ProjectResponse toResponse(Project project) {
        CaseStudyResponse caseStudy = new CaseStudyResponse(
                project.caseStudy().overview(),
                project.caseStudy().problem(),
                project.caseStudy().features());
        return new ProjectResponse(
                project.id(),
                project.title(),
                project.description(),
                project.stack(),
                project.tone(),
                project.preview(),
                project.previewAlt(),
                project.previewFit(),
                caseStudy,
                project.github(),
                project.demo(),
                project.featured());
    }
}
