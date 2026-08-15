# Harshita Gon Portfolio

A focused personal portfolio for Harshita Gon, built with Next.js App Router, TypeScript, Tailwind CSS, and a small project-specific design system.

## Overview

This site presents Harshita's profile, technical stack, experience, education, projects, writing, and contact links in a fast static portfolio page. The implementation keeps the main page server-rendered by default and only uses a client component where interactivity is needed for the theme toggle.

## Tech Stack

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui primitives
- Lucide React icons
- React Icons for technology logos

## Project Structure

```text
src/app
  layout.tsx          Root layout, metadata, fonts, theme bootstrap
  page.tsx            Home route
  globals.css         Tailwind setup and portfolio theme tokens

src/features/portfolio
  components/         Portfolio sections and feature UI
  data/profile.ts     Editable portfolio content

src/components
  design-system/      Project-specific UI wrappers
  ui/                 shadcn/ui primitives

src/lib
  links.ts            External link helper
  utils.ts            Class name merge helper
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Editing Content

Most portfolio content lives in:

```text
src/features/portfolio/data/profile.ts
```

Update this file to change:

- Name, location, and status
- Social links
- About copy
- Skills
- Projects
- Writing links
- Experience
- Education

## Design Notes

Application code should prefer components from `src/components/design-system` when a reusable UI wrapper exists. Raw shadcn primitives live in `src/components/ui` and should stay close to upstream.

The color system and theme tokens are defined in `src/app/globals.css`. Dark mode is applied before hydration from local storage, falling back to the user's system preference.

## SEO

Root metadata is configured in `src/app/layout.tsx`, including:

- Title template
- Canonical URL
- Description
- Keywords
- Open Graph metadata
- Twitter card metadata

Update `siteUrl`, `siteTitle`, and `siteDescription` there if the production domain or positioning changes.

## Verification

Before shipping changes, run:

```bash
npm run lint
npm run build
```
