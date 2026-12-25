package com.portfolio.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ProjectResponse(
        String id,
        String title,
        String description,
        List<String> stack,
        String tone,
        String preview,
        String previewAlt,
        String previewFit,
        CaseStudyResponse caseStudy,
        String github,
        String demo,
        boolean featured) {
    public ProjectResponse {
        stack = List.copyOf(stack);
    }
}
