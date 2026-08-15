import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { ThemeToggle } from "@/components/design-system/ThemeToggle";
import { profile, type Project } from "@/features/portfolio/data/profile";
import { getExternalLinkProps } from "@/lib/links";
import { cn } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function getProjectSlug(project: Pick<Project, "name" | "slug">) {
  return (
    project.slug ??
    project.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")
  );
}

function getProject(slug: string) {
  return profile.projects.find((project) => getProjectSlug(project) === slug);
}

function getProjectOverview(project: Project) {
  return project.details?.overview ?? [project.description];
}

function getProjectArchitecture(project: Project) {
  return (
    project.details?.architecture ?? [
      `Built with ${project.techStack.join(", ")}.`,
    ]
  );
}

function getProjectHighlights(project: Project) {
  return project.details?.highlights ?? project.techStack;
}

export function generateStaticParams() {
  return profile.projects.map((project) => ({
    slug: getProjectSlug(project),
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project",
    };
  }

  return {
    description: project.description,
    title: project.name,
  };
}

function ProjectSection({
  items,
  title,
}: {
  items: string[];
  title: string;
}) {
  return (
    <section className="space-y-4" aria-labelledby={`${title}-heading`}>
      <h2
        id={`${title}-heading`}
        className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
      >
        {title}
      </h2>
      <div className="space-y-3 font-mono text-xs leading-7 text-muted-foreground">
        {items.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </section>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const projectRoute = `/home/works/${slug}`;

  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--portfolio-shell)] px-0 text-foreground md:px-6">
      <article className="relative mx-auto min-h-screen w-full max-w-[952px] border-x border-border bg-background px-4 pb-10 pt-12 shadow-[0_0_80px_rgb(0_0_0/0.04)] min-[375px]:px-5 sm:px-9 md:px-12 lg:px-9 dark:shadow-[0_0_90px_rgb(0_0_0/0.32)]">
        <ThemeToggle />

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-border/70 pb-5 pr-14">
          <Link
            href="/"
            className="inline-flex min-h-8 items-center gap-2 border border-border bg-background px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-3" aria-hidden="true" />
            Back
          </Link>
          <div className="min-w-0 flex-1 text-right sm:flex-none">
            <p className="break-all font-mono text-[11px] leading-5 text-muted-foreground/80">
              {projectRoute}
            </p>
          </div>
        </div>

        <header className="mt-10 grid grid-cols-[3rem_1fr] items-start gap-4 sm:gap-5">
          <div
            className={cn(
              "grid size-12 place-items-center font-mono text-sm font-semibold",
              project.logoClassName,
            )}
            aria-hidden="true"
          >
            {project.mark}
          </div>
          <div className="min-w-0">
            <h1 className="break-words font-serif text-3xl leading-none text-foreground min-[375px]:text-4xl sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-5 max-w-2xl break-words font-mono text-xs leading-7 text-muted-foreground">
              {project.description}
            </p>
            <a
              href={project.githubHref}
              {...getExternalLinkProps(project.githubHref)}
              className="mt-6 inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-foreground underline-offset-4 transition-colors hover:text-muted-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Github
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </div>
        </header>

        <div className="mt-12 space-y-10">
          <section className="space-y-4" aria-labelledby="tech-stack-heading">
            <h2
              id="tech-stack-heading"
              className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-foreground"
            >
              Tech stack
            </h2>
            <div
              className="flex flex-wrap gap-1.5"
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
          </section>
          <ProjectSection items={getProjectOverview(project)} title="Overview" />
          <ProjectSection
            items={getProjectArchitecture(project)}
            title="Architecture"
          />
          <ProjectSection
            items={getProjectHighlights(project)}
            title="Highlights"
          />
        </div>
      </article>
    </main>
  );
}
