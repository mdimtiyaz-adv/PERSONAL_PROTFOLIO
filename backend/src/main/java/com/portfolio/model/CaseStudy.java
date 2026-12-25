package com.portfolio.model;

import java.util.List;

public record CaseStudy(String overview, String problem, List<String> features) {
    public CaseStudy {
        features = List.copyOf(features);
    }
}
