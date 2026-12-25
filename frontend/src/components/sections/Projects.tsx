"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { getProjects } from "@/services/api";
import type { ProjectResponse } from "@/types/api";

type Project = ProjectResponse;

export default function Projects() {
  const caseStudyDialogRef = useRef<HTMLDialogElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isActive = true;

    getProjects()
      .then((response) => {
        if (isActive) {
          setProjects(response);
          setLoadError(null);
        }
      })
      .catch((error: unknown) => {
        if (isActive) {
          setLoadError(
            error instanceof Error ? error.message : "Unable to load projects.",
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

  function retryLoadingProjects() {
    setLoadError(null);
    setIsLoading(true);
    setReloadKey((current) => current + 1);
  }

  useEffect(() => {
    if (selectedProject && !caseStudyDialogRef.current?.open) {
      caseStudyDialogRef.current?.showModal();
    }
  }, [selectedProject]);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-inner">
        <div className="projects-header">
          <h2>projects i have built</h2>
        </div>

        {isLoading || loadError || projects.length === 0 ? (
          <div
            className={`projects-feedback${loadError ? " projects-feedback-error" : ""}`}
            role={loadError ? "alert" : "status"}
            aria-live={loadError ? "assertive" : "polite"}
          >
            {isLoading ? (
              <p>Loading projects…</p>
            ) : loadError ? (
              <>
                <p>{loadError}</p>
                <button
                  className="projects-retry-button"
                  type="button"
                  onClick={retryLoadingProjects}
                >
                  Try again
                </button>
              </>
            ) : (
              <p>No projects are available right now.</p>
            )}
          </div>
        ) : (
          <div className="projects-stage">
            <div className="projects-stack" aria-label="Project showcase">
              {projects.map((project, index) => (
                <article
                  className={`project-stack-card ${project.tone}`}
                  key={project.id}
                >
                  <div className="project-card-topline">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {project.caseStudy && (
                    <button
                      className="project-case-study-trigger"
                      type="button"
                      aria-label={`Read the case study for ${project.title}`}
                      aria-controls="project-case-study-dialog"
                      aria-haspopup="dialog"
                      onClick={() => setSelectedProject(project)}
                    >
                      case study
                    </button>
                  )}
                  </div>

                  <div className="project-card-body">
                  <div className="project-card-copy">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <a
                    className="project-card-visual"
                    href={project.demo ?? project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title} ${project.demo ? "live demo" : "GitHub repository"}`}
                  >
                    <Image
                      className={`project-card-preview${project.previewFit === "contain" ? " project-card-preview-contain" : ""}`}
                      src={project.preview}
                      alt={project.previewAlt}
                      fill
                      sizes="(max-width: 900px) 100vw, 55vw"
                    />
                  </a>
                  </div>

                  <div className="project-card-footer">
                  <ul
                    className="project-tech-list"
                    aria-label="Technology stack"
                  >
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>

                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      GitHub ↗
                    </a>
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Live demo ↗
                      </a>
                    )}
                  </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>

      <dialog
        className="project-case-study-dialog"
        id="project-case-study-dialog"
        ref={caseStudyDialogRef}
        aria-labelledby="project-case-study-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            caseStudyDialogRef.current?.close();
          }
        }}
        onClose={() => setSelectedProject(null)}
      >
        {selectedProject?.caseStudy && (
          <div className="project-case-study-content">
            <div className="project-case-study-header">
              <p>Project case study</p>
              <button
                className="project-case-study-close"
                type="button"
                aria-label="Close case study"
                onClick={() => caseStudyDialogRef.current?.close()}
              >
                Close <span aria-hidden="true">×</span>
              </button>
            </div>
            <h2 id="project-case-study-title">{selectedProject.title}</h2>
            <p className="project-case-study-overview">
              {selectedProject.caseStudy.overview}
            </p>
            <section className="project-case-study-section">
              <h3>What it solves</h3>
              <p>{selectedProject.caseStudy.problem}</p>
            </section>
            <section className="project-case-study-section">
              <h3>Features</h3>
              <ul>
                {selectedProject.caseStudy.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
            <div className="project-case-study-stack">
              <h3>Tech stack</h3>
              <ul className="project-tech-list" aria-label="Technology stack">
                {selectedProject.stack.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
            <div className="project-case-study-links">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              {selectedProject.demo && (
                <a
                  href={selectedProject.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo ↗
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
