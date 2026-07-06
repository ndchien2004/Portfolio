/**
 * Single source of truth for all site content.
 * Everything here is derived from Nguyen Duc Chien's CV and rewritten for a
 * recruiter-facing audience. No fabricated experience — only the real CV facts,
 * professionally phrased.
 */

import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Server,
  Database,
  Wrench,
  PenTool,
  Smartphone,
  Mail,
  Phone,
  Github,
  MapPin,
  Languages,
  GraduationCap,
  Award,
  HeartHandshake,
  Trophy,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Profile                                                                    */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: "Nguyen Duc Chien",
  shortName: "Chien Nguyen",
  // Targeting frontend roles; honest about the full-stack range behind it.
  role: "Frontend Developer",
  roleLong: "Frontend Developer · Full-Stack Capable",
  // Rotating words used by the hero typewriter.
  roles: ["Frontend Developer", "React & TypeScript", "UI Engineer", "Full-Stack Builder"],
  tagline:
    "I build fast, accessible interfaces — and the APIs behind them. Final-year Software Engineering student turning clean engineering into products people enjoy using.",
  location: "Hanoi, Vietnam",
  availability: "Open to Frontend Developer roles & internships",
  email: "Ndcproduction123@gmail.com",
  phone: "+84 775 007 068",
  phoneHref: "tel:+84775007068",
  github: "https://github.com/Ndchien2004",
  githubHandle: "Ndchien2004",
  // No LinkedIn URL was provided in the CV — add yours here to surface it sitewide.
  linkedin: "",
  cvPath: "/Nguyen-Duc-Chien-CV.pdf",
  photo: "/profile.jpg",
} as const;

/* -------------------------------------------------------------------------- */
/*  Stats (hero / about quick facts — all from CV)                             */
/* -------------------------------------------------------------------------- */

export const stats: { value: string; label: string }[] = [
  { value: "~100", label: "REST APIs designed" },
  { value: "8.6/10", label: "Graduation project" },
  { value: "895", label: "TOEIC score" },
  { value: "4+", label: "Shipped projects" },
];

/* -------------------------------------------------------------------------- */
/*  About                                                                      */
/* -------------------------------------------------------------------------- */

export const about = {
  heading: "Engineering products, not just pages.",
  paragraphs: [
    "I'm Chien — a final-year Software Engineering student at FPT University with a background from Hung Yen High School for the Gifted, where I majored in Mathematics. That mathematical foundation is how I think about software: structured, precise, and built to scale.",
    "My focus is the frontend. I care about interfaces that load fast, read clearly, and respond instantly — built with React, TypeScript, and Tailwind CSS. But I'm equally comfortable on the other side of the API: my graduation project, SmartStitch, involved designing roughly 100 RESTful endpoints with Spring Boot and modelling the data layer with Hibernate/JPA and MySQL.",
    "That full-stack range is my edge as a frontend engineer. I understand the contract on both sides, so I ship features that are correct end-to-end — not just pixel-perfect. I work in real teams, plan with Jira, design in Figma, and care about the details that make a product feel finished.",
  ],
  strengths: [
    {
      title: "Frontend craft",
      description:
        "React + TypeScript interfaces with an eye for motion, accessibility, and responsive layout across every screen.",
    },
    {
      title: "Full-stack fluency",
      description:
        "Comfortable designing REST APIs, modelling data with JPA/Hibernate, and reasoning across the whole request lifecycle.",
    },
    {
      title: "Product thinking",
      description:
        "From SRS/SDS docs to ER diagrams to shipped UI — I plan deliberately and build features that solve the real problem.",
    },
    {
      title: "Communication",
      description:
        "TOEIC 895 and TOPIK 3. I document clearly, collaborate in teams, and turn requirements into working software.",
    },
  ],
  philosophy:
    "Animation should serve the user, never distract them. If I have to choose between flashy and usable, I choose usable — every time.",
} as const;

/* -------------------------------------------------------------------------- */
/*  Skills                                                                     */
/* -------------------------------------------------------------------------- */

export type SkillCategory = {
  id: string;
  title: string;
  icon: LucideIcon;
  blurb: string;
  skills: { name: string; level: number }[]; // level 1-100, used for node sizing
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    icon: Code2,
    blurb: "Building interactive, responsive interfaces.",
    skills: [
      { name: "React", level: 88 },
      { name: "Next.js", level: 80 },
      { name: "TypeScript", level: 82 },
      { name: "JavaScript", level: 88 },
      { name: "HTML / CSS", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Responsive Design", level: 86 },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    icon: Server,
    blurb: "APIs and business logic that hold up.",
    skills: [
      { name: "Java", level: 86 },
      { name: "Spring Boot", level: 84 },
      { name: "Hibernate / JPA", level: 80 },
      { name: "RESTful API", level: 86 },
      { name: "Java Servlet", level: 78 },
      { name: "JSP", level: 76 },
    ],
  },
  {
    id: "database",
    title: "Database",
    icon: Database,
    blurb: "Modelling and querying relational data.",
    skills: [
      { name: "MySQL", level: 84 },
      { name: "PostgreSQL", level: 80 },
      { name: "SQL Server", level: 78 },
      { name: "SQL", level: 84 },
      { name: "Data Modelling", level: 80 },
    ],
  },
  {
    id: "tools",
    title: "Tools & Workflow",
    icon: Wrench,
    blurb: "How I ship and collaborate.",
    skills: [
      { name: "Git / GitHub", level: 85 },
      { name: "Postman", level: 84 },
      { name: "Jira", level: 80 },
      { name: "Android Studio", level: 74 },
    ],
  },
  {
    id: "design",
    title: "UI / UX & Modelling",
    icon: PenTool,
    blurb: "Designing before building.",
    skills: [
      { name: "Figma", level: 80 },
      { name: "Visual Paradigm", level: 78 },
      { name: "UML / ERD", level: 82 },
      { name: "Wireframing", level: 78 },
    ],
  },
  {
    id: "mobile",
    title: "Mobile & Other",
    icon: Smartphone,
    blurb: "Beyond the browser.",
    skills: [
      { name: "Android (Java)", level: 74 },
      { name: "REST Integration", level: 84 },
      { name: "Generative AI APIs", level: 70 },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Experience / Journey timeline                                              */
/* -------------------------------------------------------------------------- */

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  kind: "project" | "education";
  summary: string;
  highlights: string[];
  tech?: string[];
};

export const timeline: TimelineItem[] = [
  {
    period: "2026",
    title: "FreeCard — Flashcard Learning Platform",
    org: "Personal Project",
    kind: "project",
    summary:
      "A self-initiated Quizlet-style flashcard app for active-recall study, built on a Next.js front end with a Spring Boot, Hibernate and PostgreSQL backend.",
    highlights: [
      "Built study-set creation plus flashcard, learn/quiz and match study modes",
      "Designed a relational data model (decks, cards, reviews) with spaced-repetition scheduling",
    ],
    tech: ["Next.js", "React", "Spring Boot", "Hibernate/JPA", "PostgreSQL"],
  },
  {
    period: "Jan 2026 – May 2026",
    title: "SmartStitch — Graduation Project (VCTS)",
    org: "FPT University · Capstone",
    kind: "project",
    summary:
      "Led full-stack development of a Visual Custom Tailoring System that lets customers design clothing in real time. Scored 8.6/10.",
    highlights: [
      "Designed & implemented ~100 RESTful APIs with Spring Boot for users, products, customization and orders",
      "Built an interactive 2D visual configurator with a layered image-asset pipeline for live clothing rendering",
      "Integrated a generative-AI virtual try-on to personalise the shopping experience",
    ],
    tech: ["React", "Spring Boot", "Hibernate/JPA", "MySQL", "Tailwind CSS", "REST"],
  },
  {
    period: "Oct 2025 – Nov 2025",
    title: "Online Tour Booking App",
    org: "Mobile Project · Android",
    kind: "project",
    summary:
      "Designed and built a native Android app for browsing tours and managing reservations, end to end.",
    highlights: [
      "Authored full system documentation: SRS/SDS, ER diagrams, use cases and core workflows",
      "Implemented the booking logic and mobile UI for tour discovery and reservation management",
    ],
    tech: ["Java", "Android Studio"],
  },
  {
    period: "Sep 2024 – Nov 2024",
    title: "Smart Beauty Spa Website",
    org: "5-Member Team Project",
    kind: "project",
    summary:
      "Built a dynamic spa booking website in a five-person team using Java Servlet and JSP.",
    highlights: [
      "Delivered online booking, service management and customer-profile features",
      "Collaborated across the team with shared planning and code integration",
    ],
    tech: ["Java Servlet", "JSP", "HTML", "CSS"],
  },
  {
    period: "May 2024 – Aug 2024",
    title: "User Profile Management",
    org: "Academic Project",
    kind: "project",
    summary:
      "Created a CRUD-based user profile system; recognised by instructors for functionality and code quality.",
    highlights: [
      "Implemented create, view, update and manage flows for personal information",
      "Received positive instructor feedback on implementation quality",
    ],
    tech: ["Java Servlet", "JSP", "HTML", "CSS"],
  },
  {
    period: "Sep 2022 – Present",
    title: "B.Eng. Software Engineering",
    org: "FPT University, Hanoi",
    kind: "education",
    summary:
      "Bachelor of Software Engineering. GPA 3.1/4.0. Coursework spanning web design, software lifecycle and computer communications.",
    highlights: [
      "GPA 3.1 / 4.0 with a graduation project score of 8.6 / 10",
      "Core coursework: Web Design Basics, Software Lifecycle, Computer Communications",
    ],
  },
  {
    period: "2019 – 2022",
    title: "Mathematics Major",
    org: "Hung Yen High School for the Gifted",
    kind: "education",
    summary:
      "Specialised mathematics track at a selective school for gifted students — the analytical foundation behind how I build software.",
    highlights: ["Selective Mathematics specialisation", "Foundation in structured, logical problem-solving"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Projects (with case-study detail)                                          */
/* -------------------------------------------------------------------------- */

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  featured: boolean;
  accent: string; // tailwind-friendly gradient stops
  image?: string; // live-site preview screenshot (public path) — shown as the card cover
  summary: string;
  tags: string[];
  metrics: { value: string; label: string }[];
  links?: { label: string; href: string }[];
  caseStudy: {
    problem: string;
    research: string;
    design: string;
    architecture: string;
    process: string;
    decisions: string[];
    result: string;
  };
};

export const projects: Project[] = [
  {
    slug: "smartstitch-vcts",
    title: "SmartStitch",
    subtitle: "Visual Custom Tailoring System",
    year: "2026",
    role: "Full-Stack Developer · Capstone",
    featured: true,
    accent: "from-orange-500 via-amber-500 to-yellow-500",
    image: "/previews/smartstitch.png",
    summary:
      "A real-time custom-tailoring platform where customers design their own clothing through an interactive 2D configurator, backed by ~100 REST APIs and a generative-AI virtual try-on.",
    tags: ["React", "Spring Boot", "Hibernate/JPA", "MySQL", "Tailwind CSS", "Generative AI", "REST"],
    metrics: [
      { value: "~100", label: "REST APIs" },
      { value: "8.6/10", label: "Capstone score" },
      { value: "Real-time", label: "2D configurator" },
    ],
    links: [
      { label: "Visit site", href: "https://smartstitch.id.vn" },
      { label: "GitHub", href: "https://github.com/Ndchien2004" },
    ],
    caseStudy: {
      problem:
        "Custom tailoring is hard to sell online: customers can't picture how a fabric, collar or sleeve combination will actually look, and shops can't manage the explosion of customization options against real inventory and orders.",
      research:
        "We mapped the end-to-end tailoring journey — from browsing fabrics to placing a personalised order — and translated it into formal requirements, entity relationships and admin workflows before writing code.",
      design:
        "The interface centres on a live 2D configurator. Every garment is composed of layered image assets that swap in real time as the customer changes options, so the preview always reflects the exact configuration being ordered.",
      architecture:
        "A React + Tailwind frontend talks to a Spring Boot backend exposing ~100 RESTful endpoints across user management, fabric/product data, customization config, order workflows and admin operations. Hibernate/JPA models the entities and relationships, persisting to MySQL.",
      process:
        "I designed and implemented the API surface, then validated every endpoint in Postman before wiring it to the UI. The image-asset library was prepared and organised into layers so the configurator could compose garments cheaply on the client.",
      decisions: [
        "Layer-based 2D rendering over heavy 3D — instant, cheap previews that run on any device",
        "Hibernate/JPA to keep the large relational model maintainable as customization options grew",
        "Postman-first API validation so the frontend integrated against a contract that already worked",
        "A generative-AI try-on layered on top of the configurator to lift personalisation without blocking the core flow",
      ],
      result:
        "A working platform where customers personalise garments and preview them live, with a generative-AI try-on for added realism. The capstone scored 8.6/10.",
    },
  },
  {
    slug: "freecard",
    title: "FreeCard",
    subtitle: "Flashcard Learning Platform",
    year: "2026",
    role: "Full-Stack Developer",
    featured: true,
    accent: "from-emerald-500 via-teal-500 to-cyan-500",
    image: "/previews/freecard.png",
    summary:
      "A Quizlet-style flashcard platform for learning by active recall and spaced repetition — create study sets, drill them in multiple modes, and track progress. Next.js on the front, Spring Boot + PostgreSQL behind it.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Spring Boot",
      "Hibernate/JPA",
      "PostgreSQL",
      "REST",
    ],
    metrics: [
      { value: "Spaced", label: "Repetition engine" },
      { value: "Multi-mode", label: "Study · quiz · match" },
      { value: "Next.js", label: "App Router" },
    ],
    links: [
      { label: "Visit site", href: "https://freecardvietnam.vercel.app" },
      { label: "GitHub", href: "https://github.com/Ndchien2004" },
    ],
    caseStudy: {
      problem:
        "Memorising large amounts of material is hard, and the most effective study tools often sit behind a paywall. Learners need a free, fast way to build flashcard sets and review them with proven techniques like active recall and spaced repetition.",
      research:
        "I studied how established tools such as Quizlet and Anki structure study sets and learning modes, and how spaced-repetition scheduling decides what to review and when — then scoped a focused feature set around create, study and track.",
      design:
        "The experience centres on the study set: create cards quickly, then drill them through several modes — a classic flashcard flip, a learn/quiz mode that adapts to what you get wrong, and a match game — with progress surfaced so the next session knows where to pick up.",
      architecture:
        "A Next.js (App Router) + TypeScript + Tailwind frontend consumes a Spring Boot REST API. Hibernate/JPA models the core entities — users, decks, cards and review records — and persists them to PostgreSQL, with the review schedule computed server-side.",
      process:
        "I modelled the data first (decks → cards → reviews), built and validated the REST endpoints, then layered the study modes on the client. Next.js routing and server rendering keep public study sets fast and shareable.",
      decisions: [
        "Next.js App Router for fast, SEO-friendly public study sets and clean routing",
        "PostgreSQL over a document store — study sets, cards and review history are naturally relational",
        "A spaced-repetition schedule (SM-2 style) computed on the backend so every client stays consistent",
        "Token-based auth so each learner's sets and progress stay private to them",
      ],
      result:
        "A working, free flashcard platform: learners create study sets, review them across multiple modes, and have their progress tracked through spaced repetition — built on a consistent Next.js + Spring Boot stack end to end.",
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/* -------------------------------------------------------------------------- */
/*  Certifications & achievements                                              */
/* -------------------------------------------------------------------------- */

export type Achievement = {
  title: string;
  detail: string;
  meta: string;
  icon: LucideIcon;
};

export const achievements: Achievement[] = [
  {
    title: "TOEIC 895",
    detail: "Professional working proficiency in English — fluent technical reading & communication.",
    meta: "English",
    icon: Languages,
  },
  {
    title: "TOPIK Level 3",
    detail: "Korean language proficiency certification (Test of Proficiency in Korean).",
    meta: "Korean",
    icon: Languages,
  },
  {
    title: "Graduation Project 8.6/10",
    detail: "SmartStitch capstone — full-stack tailoring platform with ~100 REST APIs.",
    meta: "FPT University",
    icon: Trophy,
  },
  {
    title: "GPA 3.1 / 4.0",
    detail: "Bachelor of Software Engineering, on track for graduation.",
    meta: "Academic",
    icon: GraduationCap,
  },
  {
    title: "Gifted Mathematics Track",
    detail: "Mathematics major at Hung Yen High School for the Gifted (2019–2022).",
    meta: "Foundation",
    icon: Award,
  },
  {
    title: "Volunteer Blood Donation",
    detail: "Took part in FPT University blood-donation drives to support the community.",
    meta: "Community",
    icon: HeartHandshake,
  },
];

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
] as const;

/* -------------------------------------------------------------------------- */
/*  Contact channels                                                           */
/* -------------------------------------------------------------------------- */

export const contactChannels: { label: string; value: string; href: string; icon: LucideIcon }[] = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
  { label: "GitHub", value: `@${profile.githubHandle}`, href: profile.github, icon: Github },
  { label: "Location", value: profile.location, href: "#", icon: MapPin },
];
