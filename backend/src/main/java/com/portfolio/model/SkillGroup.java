package com.portfolio.model;

import java.util.List;

public record SkillGroup(String name, List<String> items) {
    public SkillGroup {
        items = List.copyOf(items);
    }
}
