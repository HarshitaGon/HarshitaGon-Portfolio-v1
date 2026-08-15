import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { getExternalLinkProps } from "@/lib/links";
import { cn } from "@/lib/utils";

import type { Project } from "../data/profile";

import { ProjectDescriptionTooltip } from "./ProjectDescriptionTooltip";

type ProjectGridProps = {
  projects: Project[];
};

export function getProjectSlug(project: Pick<Project, "name" | "slug">) {
  return (
    project.slug ??
    project.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  );
}

function ProjectCard({ project }: { project: Project }) {
  const detailsHref = project.detailsHref ?? `/project/${getProjectSlug(project)}`;

  return (
    <article className="flex min-h-32 flex-col justify-between border border-border bg-card p-3.5 shadow-[0_18px_50px_rgb(0_0_0/0.04)] transition-colors hover:border-foreground/20 hover:bg-muted/25 dark:shadow-[0_20px_60px_rgb(0_0_0/0.22)] dark:hover:border-[var(--portfolio-green)]/35 dark:hover:bg-card">
      <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-3">
        <div
          className={cn(
            "grid size-9 place-items-center font-mono text-xs font-semibold",
            project.logoClassName,
          )}
          aria-hidden="true"
        >
          {project.mark}
        </div>
        <div className="min-w-0">
          <h3 className="break-words font-serif text-xl leading-none text-foreground">
            {project.name}
          </h3>
          <ProjectDescriptionTooltip description={project.description} />
        </div>
      </div>
      <div
        className="mt-4 flex flex-wrap gap-1.5"
        aria-label={`${project.name} tech stack`}
      >
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="inline-flex min-h-5 items-center border border-border bg-muted/40 px-2 py-0.5 font-mono text-[10px] uppercase text-muted-foreground dark:border-border/80 dark:bg-secondary/70 dark:text-foreground/82"
          >
            {tech}
          </span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground min-[375px]:tracking-[0.08em]">
        <div className="flex items-center gap-4">
          <Link
            href={detailsHref}
            className="inline-flex items-center gap-1 underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Details
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </Link>
          <a
            href={project.githubHref}
            {...getExternalLinkProps(project.githubHref)}
            className="inline-flex items-center gap-1 underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Github
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.name} project={project} />
      ))}
    </div>
  );
}
