import { ArrowUpRight } from "lucide-react";

import { getExternalLinkProps } from "@/lib/links";

import type { GitHubActivity } from "../data/profile";

type ActivitySectionProps = {
  githubActivities: GitHubActivity[];
};

export function ActivitySection({ githubActivities }: ActivitySectionProps) {
  return (
    <div className="space-y-3">
      {githubActivities.map((githubActivity) => (
        <a
          key={githubActivity.username}
          href={githubActivity.profileHref}
          {...getExternalLinkProps(githubActivity.profileHref)}
          className="group block border border-border bg-card p-3.5 shadow-[0_18px_50px_rgb(0_0_0/0.04)] transition-colors hover:border-foreground/20 hover:bg-muted/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:shadow-[0_20px_60px_rgb(0_0_0/0.22)] dark:hover:border-[var(--portfolio-green)]/35 dark:hover:bg-card"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-xl leading-none text-foreground transition-colors group-hover:text-[var(--portfolio-green)]">
                GitHub contributions
              </h3>
              <p className="mt-2 font-mono text-xs leading-5 text-muted-foreground">
                @{githubActivity.username}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground transition-colors group-hover:text-foreground">
              View profile
              <ArrowUpRight
                className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <div className="mt-4 overflow-x-auto border border-border bg-background/75 p-3 dark:bg-background/45">
            {/* External SVG heatmap is intentionally rendered without Next image optimization. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={githubActivity.heatmapImageHref}
              alt={`${githubActivity.username} GitHub contribution heatmap`}
              className="h-auto min-w-[680px] max-w-none"
              loading="lazy"
            />
          </div>
        </a>
      ))}
    </div>
  );
}
