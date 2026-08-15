import { getExternalLinkProps } from "@/lib/links";

import type { SocialLink } from "../data/profile";

type SiteFooterProps = {
  location: string;
  name: string;
  socials: SocialLink[];
};

export function SiteFooter({ location, name, socials }: SiteFooterProps) {
  return (
    <footer className="mt-12 grid gap-10 border-t border-border py-12 sm:grid-cols-[1fr_auto] sm:items-end">
      <p className="break-words font-serif text-3xl italic leading-none text-foreground">
        {name}
      </p>
      <nav
        className="flex min-w-0 flex-col items-start gap-3 break-words font-mono text-[11px] lowercase text-muted-foreground sm:items-end"
        aria-label="Footer links"
      >
        {socials.map((link) => (
          <a
            key={link.label}
            href={link.href}
            {...getExternalLinkProps(link.href)}
            className="underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {link.label}
          </a>
        ))}
        <span className="mt-3">
          {location.replace("Software Engineer - ", "")}
        </span>
      </nav>
    </footer>
  );
}
