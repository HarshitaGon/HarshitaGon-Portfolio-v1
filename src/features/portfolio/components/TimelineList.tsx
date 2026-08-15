import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

export type TimelineItem = {
  details?: {
    location: string;
    points: string[];
  };
  logoClassName: string;
  mark: string;
  period: string;
  subtitle: string;
  title: string;
};

type TimelineListProps = {
  items: TimelineItem[];
};

export function TimelineList({ items }: TimelineListProps) {
  return (
    <div className="[&>article+article]:border-t [&>article+article]:border-border">
      {items.map((item) => (
        <article
          key={`${item.title}-${item.period}`}
          className="py-7 transition-colors hover:bg-muted/20 dark:hover:bg-muted/18"
        >
          {item.details ? (
            <details className="group">
              <summary className="grid cursor-pointer list-none grid-cols-[2.5rem_1fr] gap-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:grid-cols-[2.5rem_1fr_auto] sm:items-center [&::-webkit-details-marker]:hidden">
                <div
                  className={cn(
                    "grid size-10 place-items-center overflow-hidden text-center font-mono text-[9px] font-bold leading-none",
                    item.logoClassName,
                  )}
                  aria-hidden="true"
                >
                  {item.mark}
                </div>
                <div className="min-w-0">
                  <h3 className="flex min-w-0 flex-wrap items-center gap-1.5 break-words font-mono text-xs font-semibold text-foreground">
                    <span className="min-w-0">{item.title}</span>
                    <ChevronDown
                      className="size-3 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="mt-2 break-words font-mono text-[11px] leading-5 text-muted-foreground">
                    {item.subtitle}
                  </p>
                </div>
                <div className="col-start-2 space-y-2 font-mono text-[11px] text-muted-foreground sm:col-start-auto sm:text-right">
                  <p>{item.period}</p>
                  <p>{item.details.location}</p>
                </div>
              </summary>
              <div className="pt-7 sm:pl-[3.25rem]">
                <ul className="space-y-3">
                  {item.details.points.map((point) => (
                    <li
                      key={point}
                      className="break-words font-mono text-[11px] leading-5 text-muted-foreground before:mr-2 before:content-['-']"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ) : (
            <div className="grid grid-cols-[2.5rem_1fr] gap-3 sm:grid-cols-[2.5rem_1fr_auto] sm:items-center">
              <div
                className={cn(
                  "grid size-10 place-items-center overflow-hidden text-center font-mono text-[9px] font-bold leading-none",
                  item.logoClassName,
                )}
                aria-hidden="true"
              >
                {item.mark}
              </div>
              <div className="min-w-0">
                <h3 className="flex min-w-0 flex-wrap items-center gap-1.5 break-words font-mono text-xs font-semibold text-foreground">
                  <span className="min-w-0">{item.title}</span>
                </h3>
                <p className="mt-2 break-words font-mono text-[11px] leading-5 text-muted-foreground">
                  {item.subtitle}
                </p>
              </div>
              <p className="col-start-2 font-mono text-[11px] text-muted-foreground sm:col-start-auto sm:text-right">
                {item.period}
              </p>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
