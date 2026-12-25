package com.portfolio.model;

import java.util.List;

public record Project(
        String id,
        String title,
        String description,
        List<String> stack,
        String tone,
        String preview,
        String previewAlt,
        String previewFit,
        CaseStudy caseStudy,
        String github,
        String demo,
        boolean featured) {
    public Project {
        stack = List.copyOf(stack);
    }
}
