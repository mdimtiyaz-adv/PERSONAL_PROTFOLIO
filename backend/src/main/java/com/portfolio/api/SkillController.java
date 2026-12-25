package com.portfolio.api;

import com.portfolio.service.SkillService;
import io.javalin.Javalin;

public final class SkillController {
    private final SkillService skillService;

    public SkillController(SkillService skillService) {
        this.skillService = skillService;
    }

    public void register(Javalin app) {
        app.get("/api/skills", context -> context.json(skillService.listSkills()));
    }
}
