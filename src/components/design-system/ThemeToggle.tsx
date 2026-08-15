"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";

const themeChangeEvent = "portfolio-theme-change";

function getIsDarkTheme() {
  if (typeof document === "undefined") {
    return false;
  }

  return document.documentElement.classList.contains("dark");
}

export function ThemeToggle() {
  const isDark = React.useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const onThemeChange = () => onStoreChange();

      window.addEventListener(themeChangeEvent, onThemeChange);
      media.addEventListener("change", onThemeChange);

      return () => {
        window.removeEventListener(themeChangeEvent, onThemeChange);
        media.removeEventListener("change", onThemeChange);
      };
    },
    getIsDarkTheme,
    () => false,
  );

  function toggleTheme() {
    const nextIsDark = !document.documentElement.classList.contains("dark");

    document.documentElement.classList.toggle("dark", nextIsDark);
    localStorage.setItem("theme", nextIsDark ? "dark" : "light");
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  return (
    <button
      type="button"
      aria-pressed={isDark}
      onClick={toggleTheme}
      className="group fixed right-4 top-5 z-20 flex h-7 w-12 items-center rounded-full border border-border bg-card/90 p-0.5 shadow-lg shadow-black/5 backdrop-blur transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:absolute md:right-3 md:top-5 dark:shadow-black/30"
      aria-label="Toggle color theme"
    >
      <span
        className="grid size-6 place-items-center rounded-full bg-foreground text-background shadow-lg transition-transform duration-200 group-hover:scale-95 dark:translate-x-5 dark:bg-[var(--portfolio-green)] dark:text-primary-foreground"
        aria-hidden="true"
      >
        <Sun className="size-3.5 dark:hidden" />
        <Moon className="hidden size-3.5 dark:block" />
      </span>
    </button>
  );
}
