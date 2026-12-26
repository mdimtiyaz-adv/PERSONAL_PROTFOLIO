"use client";

import { useEffect, useState } from "react";
import { getSkills } from "@/services/api";
import type { SkillGroupResponse } from "@/types/api";

export default function Skills() {
  const [skillGroups, setSkillGroups] = useState<SkillGroupResponse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    getSkills()
      .then((response) => {
        if (isActive) {
          setSkillGroups(response);
          setLoadError(null);
        }
      })
      .catch((error: unknown) => {
        if (isActive) {
          setLoadError(
            error instanceof Error ? error.message : "Unable to load skills.",
          );
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [reloadKey]);

  function retryLoadingSkills() {
    setLoadError(null);
    setIsLoading(true);
    setReloadKey((current) => current + 1);
  }

  return (
    <section className="skills-section" id="skills">
      <div className="skills-inner">
        <div className="skills-heading">
          <p className="section-kicker">skills</p>
          <h2>what i work with</h2>
          <p>
            A practical toolkit for building dependable products from the first
            interface to the final API.
          </p>
        </div>


        <div
          className="skills-grid"
          data-lenis-prevent
          tabIndex={0}
          aria-label="Skill categories"
          aria-busy={isLoading}
        >
          {isLoading ? (
            <div className="skills-feedback" role="status">
              Loading skills…
            </div>
          ) : loadError ? (
            <div
              className="skills-feedback skills-feedback-error"
              role="alert"
            >
              <p>{loadError}</p>
              <button
                className="skills-retry-button"
                type="button"
                onClick={retryLoadingSkills}
              >
                Try again
              </button>
            </div>
          ) : skillGroups.length === 0 ? (
            <div className="skills-feedback" role="status">
              No skills are available right now.
            </div>
          ) : (
            skillGroups.map((group, index) => (
              <article className="skill-card" key={group.name}>
                <p className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3>{group.name}</h3>
                <ul>
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
