import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa";
import {
  SiDocker,
  SiExpress,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiTypescript,
} from "react-icons/si";

export type SocialLink = {
  label: string;
  href: string;
};

export type Skill = {
  label: string;
  icon: IconType;
  accent: string;
};

export type Experience = {
  company: string;
  details: {
    location: string;
    points: string[];
  };
  role: string;
  period: string;
  logoClassName: string;
  mark: string;
};

export type Education = {
  school: string;
  degree: string;
  period: string;
  logoClassName: string;
  mark: string;
};

export type Project = {
  name: string;
  description: string;
  details?: {
    architecture?: string[];
    highlights?: string[];
    overview?: string[];
  };
  detailsHref?: string;
  logoClassName: string;
  mark: string;
  caseStudyHref: string;
  liveHref: string;
  githubHref: string;
  slug?: string;
  techStack: string[];
};

export type Writing = {
  title: string;
  description: string;
  date: string;
  topic: string;
  href?: string;
};

export type GitHubActivity = {
  username: string;
  profileHref: string;
  heatmapImageHref: string;
};

export const profile = {
  location: "Software Engineer - Kolkata, IN",
  name: "Harshita Gon",
  status: "building scalable systems",
  about: [
    "Building systems that scale, APIs that last, and interfaces that feel effortless. Always curious enough to learn something new, and stubborn enough to solve the hard problems.",
  ],
  socials: [
    { label: "Email", href: "mailto:harsitagon@gmail.com" },
    { label: "Github", href: "https://github.com/HarshitaGon" },
    { label: "Linkedin", href: "https://www.linkedin.com/in/harshita-gon/" },
  ] satisfies SocialLink[],
  stack: [
    { label: "Typescript", icon: SiTypescript, accent: "text-[#3178c6]" },
    { label: "Node.js", icon: SiNodedotjs, accent: "text-[#5fa04e]" },
    { label: "NestJS", icon: SiNestjs, accent: "text-[#e0234e]" },
    { label: "Express.js", icon: SiExpress, accent: "text-foreground" },
    { label: "Next.js", icon: SiNextdotjs, accent: "text-foreground" },
    { label: "React", icon: SiReact, accent: "text-[#61dafb]" },
    { label: "Postgres", icon: SiPostgresql, accent: "text-[#4169e1]" },
    { label: "MongoDB", icon: SiMongodb, accent: "text-[#47a248]" },
    { label: "RabbitMQ", icon: SiRabbitmq, accent: "text-[#ff6600]" },
    { label: "Redis", icon: SiRedis, accent: "text-[#ff4438]" },
    { label: "Docker", icon: SiDocker, accent: "text-[#2496ed]" },
    { label: "AWS", icon: FaAws, accent: "text-[#ff9900]" },
    { label: "Python", icon: SiPython, accent: "text-[#3776ab]" },
  ] satisfies Skill[],
  projects: [
    {
      name: "SensAI",
      description:
        "AI-powered career development platform with personalized onboarding, market insights, and technical interview practice.",
      details: {
        overview: [
          "SensAI helps professionals turn a basic career profile into practical guidance. Users onboard with their industry, specialization, experience, skills, and bio, then receive personalized market intelligence and AI-generated interview practice instead of generic career advice.",
          "The implemented product includes a public landing page, Clerk authentication, automatic local user creation, onboarding, an industry insights dashboard, technical mock quizzes, persisted assessment results, and scaffolding for future resume and cover-letter workflows.",
        ],
        architecture: [
          "Built as a full-stack Next.js App Router application where pages, layouts, server actions, API routes, and UI components live in one codebase. Server actions own business logic, Prisma owns data access, Clerk owns identity, Gemini powers AI generation, and Inngest handles scheduled background refreshes.",
          "When a user signs in, Clerk identity is synchronized into the local User table. Onboarding stores the user's career profile and finds or generates a shared IndustryInsight record for the selected industry, which keeps dashboards reusable across users with the same industry context.",
          "Gemini responses use strict JSON contracts for industry insights and quiz questions. Parsed results are normalized for Prisma enums, stored in PostgreSQL, and rendered through dashboard cards, badges, progress bars, salary charts, and persisted quiz assessments.",
        ],
        highlights: [
          "Personalized onboarding captures industry, specialization, years of experience, skills, and bio as the foundation for AI context.",
          "Industry insights dashboard shows market outlook, growth rate, demand level, salary ranges, key trends, top skills, recommended skills, and freshness metadata.",
          "AI mock interview flow generates 10 multiple-choice technical questions from the user's industry and skills, tracks answers client-side, calculates the score, and stores an Assessment record with explanations and improvement tips.",
          "Security-sensitive operations stay on the server: protected actions derive identity from Clerk sessions and query records by clerkUserId instead of trusting client-provided user IDs.",
          "Inngest scheduled-job scaffolding supports weekly regeneration of industry insight records so market data can refresh outside the request-response path.",
        ],
      },
      logoClassName: "bg-lime-400 text-black",
      mark: "",
      caseStudyHref: "#",
      liveHref: "#",
      githubHref: "https://github.com/HarshitaGon/SensAI",
      techStack: [
        "Next.js",
        "React",
        "Tailwind CSS",
        "Clerk",
        "Prisma",
        "PostgreSQL",
        "Gemini",
        "Inngest",
        "Recharts",
      ],
    },
    {
      name: "LMS",
      description:
        "Full-stack library management system for organizing catalog data, operational workflows, and persistent records.",
      details: {
        overview: [
          "LMS is a full-stack web application built to make library operations easier to manage from a modern browser-based interface. The project focuses on replacing manual, fragmented tracking with a structured system for catalog and workflow management.",
          "The application is designed as a practical library operations platform where the frontend handles the user experience, the backend exposes business APIs, and PostgreSQL keeps the operational data reliable and queryable.",
        ],
        architecture: [
          "Built with a Next.js frontend and a NestJS backend, separating the presentation layer from server-side business logic while keeping the system TypeScript-first end to end.",
          "NestJS provides a modular API layer for library workflows, validation boundaries, and service-based organization. PostgreSQL acts as the relational source of truth for records that need consistency and long-term persistence.",
          "Docker is used to make the development and runtime environment easier to reproduce across machines, especially for services such as the application server and database.",
        ],
        highlights: [
          "Clean full-stack architecture with a Next.js client, NestJS API layer, and PostgreSQL persistence.",
          "Designed for library operation workflows such as organizing records, maintaining catalog data, and supporting repeatable administrative actions.",
          "TypeScript is used across the stack to keep API contracts, data shapes, and UI logic easier to reason about.",
          "Service-oriented backend structure keeps business logic out of UI components and makes future modules easier to extend.",
          "Docker-based setup improves environment consistency for local development and deployment preparation.",
        ],
      },
      logoClassName: "bg-rose-500 text-white",
      mark: "",
      caseStudyHref: "#",
      liveHref: "#",
      githubHref: "https://github.com/HarshitaGon/LMS",
      techStack: ["Next.js", "NestJS", "PostgreSQL", "TypeScript", "Docker"],
    },
  ] satisfies Project[],
  writings: [
    {
      title:
        "An AI-Powered Full Stack Career Coaching System using Latest Technologies",
      description:
        "Co-author publication in the Proceedings of the National Conference on Communication, Computation & IoT 2026 (NCCCI 2.0), affiliated with Asansol Engineering College, India.",
      date: "2026",
      topic: "NCCCI 2.0",
      href: "https://zenodo.org/records/20285585",
    },
    {
      title: "Securing PlanScript: Implementing User Authentication with Flask",
      description:
        "A beginner-friendly guide to implementing user authentication with Flask, covering security best practices and common pitfalls.",
      date: "2023",
      topic: "Web Development",
      href: "https://medium.com/@harshitagon/securing-planscript-implementing-user-authentication-with-flask-ecaaa6ca4f80",
    },
  ] satisfies Writing[],
  githubActivities: [
    // {
    //   username: "HarshitaGon",
    //   profileHref: "https://github.com/HarshitaGon",
    //   heatmapImageHref: "https://ghchart.rshah.org/22c55e/HarshitaGon",
    // },
    {
      username: "HarshitaGon-VaraTech",
      profileHref: "https://github.com/HarshitaGon-VaraTech",
      heatmapImageHref:
        "https://ghchart.rshah.org/22c55e/HarshitaGon-VaraTech",
    },
  ] satisfies GitHubActivity[],
  experience: [
    {
      company: "Vara Infrovate",
      details: {
        location: "Kolkata, IN",
        points: [
          "Contributed to the migration of a blockchain-based certificate verification platform from a monolithic architecture to microservices, implementing CQRS and event-driven communication patterns across the IAM, Notification, and Support services.",
          "Built asynchronous, fault-tolerant transactional email notification pipelines using BullMQ, SMTP infrastructure, with retry strategies, dead-letter queuing, and backoff policies to ensure reliable delivery of business-critical emails.",
          "Designed and implemented a Server-Sent Events (SSE) based in-app notification system, enabling low-latency, real-time updates with efficient connection management.",
          "Developed a responsive corporate website for Vara Infrovate’s Blockchain Division using Next.js and Shadcn UI, delivering a modern user experience and improving the organization’s digital presence.",
        ],
      },
      role: "Software Engineering Intern",
      period: "Jan 2026 - Present",
      logoClassName: "bg-indigo-500 text-white",
      mark: "",
    },
  ] satisfies Experience[],
  education: [
    {
      school: "Asansol Engineering College",
      degree: "Bachelor of Technology in Computer Science and Business Systems",
      period: "2022 - 2026",
      logoClassName: "bg-amber-500 text-black",
      mark: "",
    },
  ] satisfies Education[],
};
