"use client";

import { FormEvent, useMemo, useState } from "react";

import { ArrowUpRight, Terminal, X } from "lucide-react";

import { getExternalLinkProps } from "@/lib/links";

type TerminalProject = {
  name: string;
  description: string;
  href?: string;
  techStack: string[];
};

type TerminalSocial = {
  label: string;
  href: string;
};

type TerminalIntroProps = {
  about: string[];
  location: string;
  name: string;
  projects: TerminalProject[];
  skills: string[];
  socials: TerminalSocial[];
  status: string;
};

type CommandResult = {
  command: string;
  lines: string[];
  links?: TerminalSocial[];
};

const commandSuggestions = ["whoami", "skills", "projects", "contact"];

function normalizeCommand(value: string) {
  return value.trim().toLowerCase();
}

function formatContactHref(href: string) {
  return href.startsWith("mailto:") ? href.replace("mailto:", "") : href;
}

export function TerminalIntro({
  about,
  location,
  name,
  projects,
  skills,
  socials,
  status,
}: TerminalIntroProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandResult[]>([
    {
      command: "whoami",
      lines: [name, location, status, ...about],
    },
  ]);

  const commandHandlers = useMemo(
    () => ({
      contact: {
        lines: socials.map(
          (social) => `${social.label}: ${formatContactHref(social.href)}`,
        ),
        links: socials,
      },
      help: {
        lines: ["whoami", "skills", "projects", "contact", "clear"],
      },
      projects: {
        lines: projects.flatMap((project) => [
          `${project.name} - ${project.description}`,
          `stack: ${project.techStack.join(", ")}`,
        ]),
      },
      skills: {
        lines: [skills.join(", ")],
      },
      whoami: {
        lines: [name, location, status, ...about],
      },
    }),
    [about, location, name, projects, skills, socials, status],
  );

  function runCommand(rawCommand: string) {
    const command = normalizeCommand(rawCommand);

    if (!command) {
      return;
    }

    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const result = commandHandlers[command as keyof typeof commandHandlers] ?? {
      lines: [`command not found: ${command}`, "try: help"],
    };

    setHistory((currentHistory) => [
      ...currentHistory,
      {
        command,
        lines: result.lines,
        links: "links" in result ? result.links : undefined,
      },
    ]);
    setInput("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(input);
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex h-10 items-center gap-2 border border-border bg-background/95 px-4 font-mono text-[10px] uppercase tracking-[0.08em] text-foreground shadow-[0_18px_50px_rgb(0_0_0/0.08)] backdrop-blur transition-colors hover:border-[var(--portfolio-green)]/60 hover:bg-card hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-card/95 dark:shadow-[0_20px_60px_rgb(0_0_0/0.32)] dark:hover:border-[var(--portfolio-green)]/45"
        >
          <Terminal
            className="size-3 text-[var(--portfolio-green)]"
            aria-hidden="true"
          />
          Open terminal
        </button>
      </div>
    );
  }

  return (
    <section
      className="fixed bottom-4 right-4 z-40 max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] overflow-hidden border border-border bg-card p-3.5 shadow-[0_18px_50px_rgb(0_0_0/0.16)] sm:bottom-6 sm:right-6 sm:w-[min(38rem,calc(100vw-3rem))] dark:shadow-[0_20px_60px_rgb(0_0_0/0.45)]"
      aria-label="Interactive terminal intro"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground">
            <Terminal
              className="size-3 text-[var(--portfolio-green)]"
              aria-hidden="true"
            />
            harshita.dev
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="inline-flex size-6 items-center justify-center border border-border bg-muted/35 text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Close terminal"
          >
            <X className="size-3" aria-hidden="true" />
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {commandSuggestions.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => runCommand(command)}
              className="inline-flex min-h-6 items-center border border-border bg-muted/35 px-2 font-mono text-[10px] uppercase text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-muted/55 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-secondary/55"
            >
              {command}
            </button>
          ))}
        </div>
      </div>

      <div className="max-h-72 space-y-4 overflow-y-auto py-4 pr-1">
        {history.length ? (
          history.map((entry, index) => (
            <div key={`${entry.command}-${index}`} className="space-y-2">
              <p className="break-words font-mono text-xs text-foreground">
                <span className="text-[var(--portfolio-green)]">$</span>{" "}
                {entry.command}
              </p>
              <div className="space-y-1.5 pl-4 font-mono text-xs leading-6 text-muted-foreground">
                {entry.lines.map((line) => (
                  <p key={line} className="break-words">
                    {line}
                  </p>
                ))}
                {entry.links?.length ? (
                  <div className="flex flex-wrap gap-3 pt-1">
                    {entry.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        {...getExternalLinkProps(link.href)}
                        className="inline-flex items-center gap-1 uppercase tracking-[0.08em] text-foreground underline-offset-4 hover:text-muted-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ))
        ) : (
          <p className="font-mono text-xs leading-6 text-muted-foreground">
            terminal cleared.
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-t border-border pt-3"
      >
        <span
          className="font-mono text-xs text-[var(--portfolio-green)]"
          aria-hidden="true"
        >
          $
        </span>
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          className="h-9 min-w-0 bg-transparent font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground"
          placeholder="type help"
          aria-label="Terminal command"
        />
        <button
          type="submit"
          className="inline-flex h-8 items-center border border-border bg-foreground px-3 font-mono text-[10px] uppercase tracking-[0.08em] text-background transition-colors hover:bg-foreground/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          run
        </button>
      </form>
    </section>
  );
}
