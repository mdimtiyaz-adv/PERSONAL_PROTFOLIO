package com.portfolio.data;

import com.portfolio.model.CaseStudy;
import com.portfolio.model.Project;
import com.portfolio.model.SkillGroup;
import java.util.List;

public final class PortfolioData {
    private static final List<Project> PROJECTS = List.of(
            new Project(
                    "aapat-saathi",
                    "Aapat saathi",
                    "An emergency response platform connecting people with essential safety resources, rapid assistance, and real-time support.",
                    List.of("React.js", "node.js", "MongoDB"),
                    "project-tone-sunset",
                    "/projects/aapat-saathi.webp",
                    "Aapat Saathi emergency response landing page",
                    null,
                    new CaseStudy(
                            "Aapat Saathi is an emergency-response platform for people who need urgent help and the organizations that coordinate it. It brings citizen and responder workflows into one service, helping reports move toward assistance rather than getting lost across separate channels.",
                            "It targets the delay and confusion between reporting an incident, identifying the appropriate response group, and following progress.",
                            List.of(
                                    "An SOS flow available from the public landing page without signing in.",
                                    "Separate citizen, emergency-organization, and administrator routes.",
                                    "Role-specific dashboards and emergency-hub management.",
                                    "Live coordination and AI-assisted triage highlighted by the landing page.")),
                    "https://github.com/mdimtiyaz-adv/Aapat_Saathi",
                    "https://aapat-saathi-final-krsp.vercel.app/",
                    true),
            new Project(
                    "hospital-management-system",
                    "Hospital management system",
                    "A Java and SQL console application for managing patient, doctor, and appointment records with ID-based lookups.",
                    List.of("Java", "SQL"),
                    "project-tone-ocean",
                    "/projects/hospital-management.svg",
                    "Illustrated terminal preview of the Hospital Management System",
                    null,
                    new CaseStudy(
                            "Hospital Management System is a Java-and-SQL program for handling patient, doctor, and appointment records. A shared database connection supports a menu-driven workflow, keeping common tasks and lookups together instead of scattered across manual lists.",
                            "It organizes routine record management and makes it easier to find patients and appointments by their identifiers.",
                            List.of(
                                    "Add and view patient records, then look up a patient by ID.",
                                    "Review doctor records and book an appointment.",
                                    "List appointments or retrieve a specific appointment by ID.",
                                    "A direct console menu keeps these database-backed tasks accessible in one place.")),
                    "https://github.com/mdimtiyaz-adv/backend_projects/tree/main/Hospital_management",
                    null,
                    true),
            new Project(
                    "bank-management-system",
                    "Bank management system",
                    "A Java banking application that models accounts, cards, customers, and transactions with PostgreSQL and JDBC.",
                    List.of("Java", "PostgreSQL", "JDBC"),
                    "project-tone-lilac",
                    "/projects/bank-management.svg",
                    "Illustrated architecture preview of the Java bank management system",
                    null,
                    new CaseStudy(
                            "Bank Management System is a console-based Java application for exploring how banking data can be organized and persisted. It connects Java to PostgreSQL through JDBC and separates configuration, domain models, repositories, services, and utilities. The project models accounts, cards, customers, and transactions, keeping database access distinct from application logic.",
                            "It provides a structured starting point for managing banking records without mixing persistence code into every part of the application.",
                            List.of(
                                    "Domain models for accounts, cards, customers, and transactions.",
                                    "Repository and service layers organize data access and application operations.",
                                    "JDBC connects the Java application to PostgreSQL.",
                                    "Database configuration is supplied through environment variables.")),
                    "https://github.com/mdimtiyaz-adv/backend_projects/tree/main/bank-management-system",
                    null,
                    true),
            new Project(
                    "chiya-wallah",
                    "Chiya Wallah",
                    "A restaurant website showcasing its menu, delicious offerings, ambiance, and customer-friendly online dining experience.",
                    List.of("React", "Spring Boot", "SQL", "java", "javascript", "Gsap"),
                    "project-tone-forest",
                    "/projects/chiya-wallah.webp",
                    "Chiya Wallah restaurant website homepage",
                    null,
                    new CaseStudy(
                            "Chiya Wallah is a responsive single-page website for a tea house. It gives visitors a quick way to learn about the restaurant, browse its menu and gallery, and find reservation and contact information. Warm food-focused visuals, clear navigation, and scroll animations make the site feel inviting while keeping key details easy to reach.",
                            "It brings a restaurant's essential information together instead of making visitors search across disconnected pages.",
                            List.of(
                                    "Responsive sections introduce the restaurant and its menu.",
                                    "Menu tabs help visitors browse food and drink options.",
                                    "A gallery and testimonials add visual and customer context.",
                                    "Animated transitions support the page without hiding its core information.")),
                    "https://github.com/mdimtiyaz-adv/Webdev_Projects/tree/main/FUTURE_FS_02",
                    "https://chiyawallah.netlify.app/",
                    false),
            new Project(
                    "chiya-bhumi",
                    "Chiya bhumi",
                    "A Cafe website showcasing its menu, delicious offerings, ambiance, and customer-friendly online dining experience.",
                    List.of("Html", "css", "javascript", "GitHub"),
                    "project-tone-ink",
                    "/projects/chiya-bhumi.webp",
                    "Chiya Bhumi cafe brand artwork",
                    "contain",
                    new CaseStudy(
                            "Chiya Bhumi is a café website that introduces the brand and helps visitors explore its menu and restaurant information. It brings popular dishes, café imagery, and navigation to key sections into a single browsing experience, so visitors can understand what the café offers before reaching out or visiting.",
                            "It gives the café a focused online presence and makes its offerings easier to discover at a glance.",
                            List.of(
                                    "Dedicated sections present the café, menu, and popular dishes.",
                                    "Food imagery helps visitors explore the offerings visually.",
                                    "Testimonials and about information add context to the café.",
                                    "Contact details provide a path for visitors to follow up.")),
                    "https://github.com/mdimtiyaz-adv/e_com_backend/tree/main/chiya%20bhumi",
                    null,
                    false),
            new Project(
                    "css-color-generator",
                    "Css color Generator",
                    "A color generator system which generates different gradient of colors",
                    List.of("Html", "Css", "JavaScript", "GitHub"),
                    "project-tone-coral",
                    "/projects/css-color-generator.webp",
                    "CSS Color Generator gradient preview",
                    null,
                    new CaseStudy(
                            "CSS Color Generator is a small browser utility for creating and copying CSS linear gradients without hand-writing each color value. Users can change either color, see the gradient update in the page preview, and copy the generated CSS snippet for use in another project.",
                            "It reduces the friction of trying color combinations and transferring a finished gradient into a stylesheet.",
                            List.of(
                                    "Generate random hexadecimal color values.",
                                    "Preview the selected colors as a live gradient.",
                                    "Read the generated CSS linear-gradient declaration.",
                                    "Copy the CSS for reuse in another project.")),
                    "https://github.com/mdimtiyaz-adv/Webdev_Projects/tree/main/css-color-generator",
                    "https://csscologenerator.netlify.app/",
                    false));

    private static final List<SkillGroup> SKILLS = List.of(
            new SkillGroup("frontend", List.of("React", "JavaScript", "Next.js", "TypeScript", "HTML & CSS")),
            new SkillGroup("backend", List.of("Java", "Spring Boot", "REST APIs", "Security")),
            new SkillGroup("data & tools", List.of("SQL", "Docker", "REST APIs", "Testing")),
            new SkillGroup("AI environment", List.of("Claude", "Vercel", "Git", "GitHub")));

    private PortfolioData() {}

    public static List<Project> projects() {
        return PROJECTS;
    }

    public static List<SkillGroup> skills() {
        return SKILLS;
    }

}
