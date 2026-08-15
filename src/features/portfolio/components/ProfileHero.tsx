import { getExternalLinkProps } from "@/lib/links";

import type { SocialLink } from "../data/profile";

import { StatusBadge } from "./StatusBadge";

type ProfileHeroProps = {
  location: string;
  name: string;
  socials: SocialLink[];
  status: string;
};

export function ProfileHero({
  location,
  name,
  socials,
  status,
}: ProfileHeroProps) {
  return (
    <header className="max-w-3xl">
      <p className="flex max-w-full items-center gap-3 break-words font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground min-[375px]:tracking-[0.14em]">
        <span
          className="relative flex size-3 shrink-0 items-center justify-center"
          aria-hidden="true"
        >
          <span className="location-bubble absolute size-5 rounded-full bg-[var(--portfolio-green)]/30" />
          <span className="size-2 rounded-full bg-[var(--portfolio-green)]" />
        </span>
        <span className="min-w-0">{location}</span>
      </p>
      <h1 className="mt-5 text-wrap break-words font-serif text-4xl leading-none tracking-normal text-foreground min-[375px]:text-5xl sm:text-6xl md:text-[68px]">
        {name}
      </h1>
      <div className="mt-7">
        <StatusBadge status={status} />
      </div>
      <nav
        className="mt-8 flex flex-wrap gap-x-5 gap-y-3 min-[375px]:gap-x-6"
        aria-label="Social links"
      >
        {socials.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...getExternalLinkProps(link.href)}
            className="font-mono text-[11px] uppercase tracking-[0.08em] text-foreground underline-offset-4 transition-colors hover:text-muted-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
