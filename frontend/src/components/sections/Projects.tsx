"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type CaseStudy = {
  overview: string;
  problem: string;
  features: string[];
};

type Project = {
  title: string;
  description: string;
  stack: string[];
  tone: string;
  preview: string;
  previewAlt: string;
  previewFit?: "cover" | "contain";
  caseStudy: CaseStudy;
  github: string;
  demo?: string;
};

const projects: Project[] = [
  {
    title: "Aapat saathi",
    description:
      "An emergency response platform connecting people with essential safety resources, rapid assistance, and real-time support.",
    stack: ["React.js", "node.js", "MongoDB"],
    tone: "project-tone-sunset",
    preview: "/projects/aapat-saathi.webp",
    previewAlt: "Aapat Saathi emergency response landing page",
    caseStudy: {
      overview:
        "Aapat Saathi is an emergency-response platform for people who need urgent help and the organizations that coordinate it. It brings citizen and responder workflows into one service, helping reports move toward assistance rather than getting lost across separate channels.",
      problem:
        "It targets the delay and confusion between reporting an incident, identifying the appropriate response group, and following progress.",
      features: [
        "An SOS flow available from the public landing page without signing in.",
        "Separate citizen, emergency-organization, and administrator routes.",
        "Role-specific dashboards and emergency-hub management.",
        "Live coordination and AI-assisted triage highlighted by the landing page.",
      ],
    },
    github: "https://github.com/mdimtiyaz-adv/Aapat_Saathi",
    demo: "https://aapat-saathi-final-krsp.vercel.app/",
  },
  {
    title: "Hospital management system",
    description:
      "A Java and SQL console application for managing patient, doctor, and appointment records with ID-based lookups.",
    stack: ["Java", "SQL"],
    tone: "project-tone-ocean",
    preview: "/projects/hospital-management.svg",
    previewAlt: "Illustrated terminal preview of the Hospital Management System",
    caseStudy: {
      overview:
        "Hospital Management System is a Java-and-SQL program for handling patient, doctor, and appointment records. A shared database connection supports a menu-driven workflow, keeping common tasks and lookups together instead of scattered across manual lists.",
      problem:
        "It organizes routine record management and makes it easier to find patients and appointments by their identifiers.",
      features: [
        "Add and view patient records, then look up a patient by ID.",
        "Review doctor records and book an appointment.",
        "List appointments or retrieve a specific appointment by ID.",
        "A direct console menu keeps these database-backed tasks accessible in one place.",
      ],
    },
    github:
      "https://github.com/mdimtiyaz-adv/backend_projects/tree/main/Hospital_management",
  },
  {
    title: "Bank management system",
    description:
      "A Java banking application that models accounts, cards, customers, and transactions with PostgreSQL and JDBC.",
    stack: ["Java", "PostgreSQL", "JDBC"],
    tone: "project-tone-lilac",
    preview: "/projects/bank-management.svg",
    previewAlt: "Illustrated architecture preview of the Java bank management system",
    caseStudy: {
      overview:
        "Bank Management System is a console-based Java application for exploring how banking data can be organized and persisted. It connects Java to PostgreSQL through JDBC and separates configuration, domain models, repositories, services, and utilities. The project models accounts, cards, customers, and transactions, keeping database access distinct from application logic.",
      problem:
        "It provides a structured starting point for managing banking records without mixing persistence code into every part of the application.",
      features: [
        "Domain models for accounts, cards, customers, and transactions.",
        "Repository and service layers organize data access and application operations.",
        "JDBC connects the Java application to PostgreSQL.",
        "Database configuration is supplied through environment variables.",
      ],
    },
    github:
      "https://github.com/mdimtiyaz-adv/backend_projects/tree/main/bank-management-system",
  },
  {
    title: "Chiya Wallah",
    description:
      "A restaurant website showcasing its menu, delicious offerings, ambiance, and customer-friendly online dining experience.",
    stack: ["React", "Spring Boot", "SQL", "java", "javascript", "Gsap"],
    tone: "project-tone-forest",
    preview: "/projects/chiya-wallah.webp",
    previewAlt: "Chiya Wallah restaurant website homepage",
    caseStudy: {
      overview:
        "Chiya Wallah is a responsive single-page website for a tea house. It gives visitors a quick way to learn about the restaurant, browse its menu and gallery, and find reservation and contact information. Warm food-focused visuals, clear navigation, and scroll animations make the site feel inviting while keeping key details easy to reach.",
      problem:
        "It brings a restaurant's essential information together instead of making visitors search across disconnected pages.",
      features: [
        "Responsive sections introduce the restaurant and its menu.",
        "Menu tabs help visitors browse food and drink options.",
        "A gallery and testimonials add visual and customer context.",
        "Animated transitions support the page without hiding its core information.",
      ],
    },
    github:
      "https://github.com/mdimtiyaz-adv/Webdev_Projects/tree/main/FUTURE_FS_02",
    demo: "https://chiyawallah.netlify.app/",
  },
  {
    title: "Chiya bhumi ",
    description:
      "A Cafe website showcasing its menu, delicious offerings, ambiance, and customer-friendly online dining experience.",
    stack: ["Html", "css", "javascript", "GitHub"],
    tone: "project-tone-ink",
    preview: "/projects/chiya-bhumi.webp",
    previewAlt: "Chiya Bhumi cafe brand artwork",
    previewFit: "contain",
    caseStudy: {
      overview:
        "Chiya Bhumi is a café website that introduces the brand and helps visitors explore its menu and restaurant information. It brings popular dishes, café imagery, and navigation to key sections into a single browsing experience, so visitors can understand what the café offers before reaching out or visiting.",
      problem:
        "It gives the café a focused online presence and makes its offerings easier to discover at a glance.",
      features: [
        "Dedicated sections present the café, menu, and popular dishes.",
        "Food imagery helps visitors explore the offerings visually.",
        "Testimonials and about information add context to the café.",
        "Contact details provide a path for visitors to follow up.",
      ],
    },
    github:
      "https://github.com/mdimtiyaz-adv/e_com_backend/tree/main/chiya%20bhumi",
  },
  {
    title: "Css color Generator",
    description:
      "A color generator system which generates different gradient of colors",
    stack: ["Html", "Css", "JavaScript", "GitHub"],
    tone: "project-tone-coral",
    preview: "/projects/css-color-generator.webp",
    previewAlt: "CSS Color Generator gradient preview",
    caseStudy: {
      overview:
        "CSS Color Generator is a small browser utility for creating and copying CSS linear gradients without hand-writing each color value. Users can change either color, see the gradient update in the page preview, and copy the generated CSS snippet for use in another project.",
      problem:
        "It reduces the friction of trying color combinations and transferring a finished gradient into a stylesheet.",
      features: [
        "Generate random hexadecimal color values.",
        "Preview the selected colors as a live gradient.",
        "Read the generated CSS linear-gradient declaration.",
        "Copy the CSS for reuse in another project.",
      ],
    },
    github:
      "https://github.com/mdimtiyaz-adv/Webdev_Projects/tree/main/css-color-generator",
    demo: "https://csscologenerator.netlify.app/",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const caseStudyDialogRef = useRef<HTMLDialogElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const projectSignature = JSON.stringify(projects.map(({ title }) => title));

  useEffect(() => {
    if (selectedProject && !caseStudyDialogRef.current?.open) {
      caseStudyDialogRef.current?.showModal();
    }
  }, [selectedProject]);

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
    const getScrollDistance = () => Math.max(3000, cards.length * getTravel());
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
        // Give each card time to settle and show its footer before the next enters.
        const transitionStart = 1 + index * 2;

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
  }, [projectSignature]);

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-inner">
        <div className="projects-header">
          <h2>projects i have built</h2>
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
        {selectedProject && (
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
