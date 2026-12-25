package com.portfolio.service;

import com.portfolio.data.PortfolioData;
import com.portfolio.dto.SkillGroupResponse;
import java.util.List;

public class SkillService {
    public List<SkillGroupResponse> listSkills() {
        return PortfolioData.skills().stream()
                .map(skill -> new SkillGroupResponse(skill.name(), skill.items()))
                .toList();
    }
}
