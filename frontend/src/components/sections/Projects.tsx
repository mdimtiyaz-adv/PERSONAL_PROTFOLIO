"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Project = {
  title: string;
  description: string;
  stack: string[];
  tone: string;
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Scalable commerce platform",
    description:
      "A dependable full-stack foundation for catalog, checkout, and customer workflows.",
    stack: ["Next.js", "Java", "Spring Boot"],
    tone: "project-tone-sunset",
  },
  {
    title: "Operations dashboard",
    description:
      "A focused workspace that turns complex operational data into clear daily decisions.",
    stack: ["React", "TypeScript", "REST API"],
    tone: "project-tone-ocean",
  },
  {
    title: "Learning companion",
    description:
      "An intuitive study experience designed to make planning, practice, and progress feel simple.",
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    tone: "project-tone-lilac",
  },
  {
    title: "Booking experience",
    description:
      "A clean booking flow that helps people discover an option, choose a time, and confirm quickly.",
    stack: ["React", "Spring Boot", "SQL"],
    tone: "project-tone-forest",
  },
  {
    title: "Developer toolkit",
    description:
      "A small set of reusable tools and patterns for shipping consistent products faster.",
    stack: ["Java", "Docker", "GitHub"],
    tone: "project-tone-ink",
  },
  {
    title: "Your next project",
    description:
      "This space is ready for the next product, experiment, or case study you want to showcase.",
    stack: ["Your stack", "Your idea", "Coming soon"],
    tone: "project-tone-coral",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const stage = stageRef.current;
    const stack = stackRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLElement[];

    if (!section || !stage || !stack || cards.length === 0) {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(cards, { clearProps: "all" });
      stage.style.minHeight = "";
      return undefined;
    }

    const getTravel = () => Math.min(window.innerHeight * 0.62, 500);
    const getStickyOffset = () =>
      Math.min(Math.max(window.innerHeight * 0.14, 96), 140);
    const getIncomingOffset = () =>
      Math.max(window.innerHeight - getStickyOffset() + 40, getTravel());
    const getScrollDistance = () =>
      Math.max(3000, cards.length * getTravel());
    const syncStageHeight = () => {
      stage.style.minHeight = `${
        getScrollDistance() + window.innerHeight - getStickyOffset()
      }px`;
    };

    syncStageHeight();

    const context = gsap.context(() => {
      gsap.set(cards, {
        // Keep every incoming card below the viewport until its own turn.
        // This prevents Project 02 from covering Project 01's footer on entry.
        y: (index) => (index === 0 ? 0 : getIncomingOffset()),
        opacity: 1,
        x: 0,
        xPercent: 0,
        scale: 1,
        rotate: 0,
        transformOrigin: "50% 50%",
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          // CSS sticky owns the stable frame position. ScrollTrigger only
          // maps scroll progress to the incoming cards, avoiding a pin jump.
          trigger: stage,
          start: () => `top top+=${getStickyOffset()}`,
          end: "bottom bottom",
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      cards.slice(1).forEach((card, index) => {
        // Let the first card settle in its sticky frame and expose its full
        // footer before the next project starts entering from below.
        const transitionStart = 1 + index;

        timeline.to(
          card,
          {
            y: 0,
            duration: 1,
            ease: "power2.out",
          },
          transitionStart,
        );
      });
    }, section);

    const handleRefresh = () => syncStageHeight();
    ScrollTrigger.addEventListener("refreshInit", handleRefresh);

    return () => {
      ScrollTrigger.removeEventListener("refreshInit", handleRefresh);
      context.revert();
      stage.style.minHeight = "";
    };
  }, []);

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-inner">
        <div className="projects-header">
          <h2>a few projects. more coming soon.</h2>
          <p>
            Scroll through a selection of products, experiments, and systems.
            Each card is ready for your real project details, links, and case
            study content.
          </p>
        </div>

        <div className="projects-stage" ref={stageRef}>
          <div
            className="projects-stack"
            aria-label="Project showcase"
            ref={stackRef}
          >
            {projects.map((project, index) => (
              <article
                className={`project-stack-card ${project.tone}`}
                key={project.title}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
              >
                <div className="project-card-topline">
                  <span>0{index + 1}</span>
                  <span>case study</span>
                </div>

                <div className="project-card-body">
                  <div className="project-card-copy">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <div className="project-card-visual" aria-hidden="true">
                    <span>project {String(index + 1).padStart(2, "0")}</span>
                  </div>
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
                    {project.github ? (
                      <a href={project.github} target="_blank" rel="noreferrer">
                        GitHub ↗
                      </a>
                    ) : (
                      <span aria-disabled="true">GitHub soon</span>
                    )}
                    {project.demo ? (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        Live demo ↗
                      </a>
                    ) : (
                      <span aria-disabled="true">Demo soon</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
