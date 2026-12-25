package com.portfolio.dto;

import java.util.List;

public record SkillGroupResponse(String name, List<String> items) {
    public SkillGroupResponse {
        items = List.copyOf(items);
    }
}
