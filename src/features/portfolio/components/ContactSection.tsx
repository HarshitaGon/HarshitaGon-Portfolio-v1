import { ArrowUpRight } from "lucide-react";

import { getExternalLinkProps } from "@/lib/links";

import type { SocialLink } from "../data/profile";

type ContactSectionProps = {
  socials: SocialLink[];
};

export function ContactSection({ socials }: ContactSectionProps) {
  const email = socials.find((link) => link.label === "Email");
  const linkedin = socials.find((link) => link.label === "Linkedin");

  return (
    <section
      className="border-t border-border pt-10"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-xl">
        <h2
          id="contact-heading"
          className="text-wrap break-words font-serif text-2xl leading-none text-foreground min-[375px]:text-3xl"
        >
          want to work together?
        </h2>
        <p className="mt-5 font-mono text-xs leading-6 text-muted-foreground">
          email me, or hit me up on linkedin.
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5 font-mono text-xs">
          {email ? (
            <a
              href={email.href}
              {...getExternalLinkProps(email.href)}
              className="inline-flex h-10 min-w-0 items-center rounded-sm bg-foreground px-4 text-background shadow-[0_12px_34px_rgb(0_0_0/0.08)] transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-[var(--portfolio-green)] dark:text-primary-foreground dark:shadow-[0_14px_40px_rgb(12_182_120/0.18)]"
            >
              email me
            </a>
          ) : null}
          {linkedin ? (
            <a
              href={linkedin.href}
              {...getExternalLinkProps(linkedin.href)}
              className="inline-flex h-10 min-w-0 items-center gap-2 rounded-sm border border-border bg-card px-4 text-foreground transition-colors hover:border-foreground/30 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              linkedin
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
