import { ArrowUpRight } from "lucide-react";

import type { Writing } from "../data/profile";

type WritingListProps = {
  writings: Writing[];
};

export function WritingList({ writings }: WritingListProps) {
  return (
    <div className="divide-y divide-border/60">
      {writings.map((writing) => {
        const content = (
          <>
            <div className="min-w-0">
              <h3 className="break-words font-serif text-lg leading-tight text-foreground transition-colors group-hover:text-[var(--portfolio-green)] min-[375px]:text-xl">
                {writing.title}
              </h3>
              <p className="mt-2 max-w-2xl break-words font-mono text-xs leading-6 text-muted-foreground">
                {writing.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground min-[375px]:tracking-[0.08em] sm:justify-end">
              {writing.date ? <span>{writing.date}</span> : null}
              <span>{writing.topic}</span>
              {writing.href ? (
                <ArrowUpRight
                  className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          </>
        );

        return writing.href ? (
          <a
            key={writing.title}
            href={writing.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-4 py-5 transition-colors hover:bg-muted/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
          >
            {content}
          </a>
        ) : (
          <article
            key={writing.title}
            className="grid gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
          >
            {content}
          </article>
        );
      })}
    </div>
  );
}
