package com.portfolio.dto;

import java.util.List;

public record CaseStudyResponse(String overview, String problem, List<String> features) {
    public CaseStudyResponse {
        features = List.copyOf(features);
    }
}
