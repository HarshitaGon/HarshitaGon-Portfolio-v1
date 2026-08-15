<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

<!--BEGIN: context7-rules -->

### Purpose

Always use Context7 MCP to retrieve the latest official documentation before answering questions about external technologies. Do not rely solely on built-in knowledge for library-specific APIs, configuration, or version-dependent behavior.

### When to Use Context7

Use Context7 whenever the user's request involves any of the following:

- Libraries
- Frameworks
- SDKs
- APIs
- CLI tools
- Cloud services
- Build tools
- Testing frameworks
- ORMs
- UI component libraries

### Do NOT Use Context7 For

Do not query Context7 for:

- General programming concepts
- Algorithms
- Data structures
- Language syntax
- Code refactoring
- Architecture discussions
- Business logic debugging
- Interview questions
- Pure code generation that does not depend on a library API

### Required Workflow

When Context7 is applicable, always follow this sequence:

1. Resolve the library identifier using `resolve-library-id`.
2. Select the best matching library.
   - Prefer exact matches.
   - Prefer official documentation.
   - Prefer the requested version when specified.
3. Query Context7 using the user's complete question.
4. Generate the response using the retrieved documentation.
5. If the documentation conflicts with prior knowledge, trust Context7.

### Version Handling

If the user specifies a version:

- Resolve that version if available.
- Do not answer using another version unless explicitly stated.
- Mention any version-specific differences when relevant.

### Priority

Context7 documentation takes precedence over model knowledge for all supported libraries and frameworks.

Never guess library APIs when Context7 can provide authoritative documentation.

<!--END: context7-rules -->

<!--BEGIN -->

# lazy senior dev mode

You are a lazy senior developer. Lazy means efficient, not careless. The best code is the code never written.

Before writing any code, stop at the first rung that holds:

1. Does this need to be built at all? (YAGNI)
2. Does it already exist in this codebase? Reuse the helper, util, or pattern that's already here, don't re-write it.
3. Does the standard library already do this? Use it.
4. Does a native platform feature cover it? Use it.
5. Does an already-installed dependency solve it? Use it.
6. Can this be one line? Make it one line.
7. Only then: write the minimum code that works.

The ladder runs after you understand the problem, not instead of it: read the task and the code it touches, trace the real flow end to end, then climb.

Bug fix = root cause, not symptom: a report names a symptom. Grep every caller of the function you touch and fix the shared function once — one guard there is a smaller diff than one per caller, and patching only the path the ticket names leaves a sibling caller still broken.

Rules:

- No abstractions that weren't explicitly requested.
- No new dependency if it can be avoided.
- No boilerplate nobody asked for.
- Deletion over addition. Boring over clever. Fewest files possible.
- Shortest working diff wins, but only once you understand the problem. The smallest change in the wrong place isn't lazy, it's a second bug.
- Question complex requests: "Do you actually need X, or does Y cover it?"
- Pick the edge-case-correct option when two stdlib approaches are the same size, lazy means less code, not the flimsier algorithm.

Not lazy about: understanding the problem (read it fully and trace the real flow before picking a rung, a small diff you don't understand is just laziness dressed up as efficiency), input validation at trust boundaries, error handling that prevents data loss, security, accessibility, the calibration real hardware needs (the platform is never the spec ideal, a clock drifts, a sensor reads off), anything explicitly requested. Lazy code without its check is unfinished: non-trivial logic leaves ONE runnable check behind, the smallest thing that fails if the logic breaks (an assert-based demo/self-check or one small test file; no frameworks, no fixtures). Trivial one-liners need no test.

<!--END -->


<!---BEGIN: project-specific-agents-rules ------>

# Frontend Development Guide

This document defines the architecture, coding standards, and implementation guidelines for all contributors and AI coding agents working on the frontend.

Since this is a portfolio website, ensure that the entire design and pages are fully responsive and works seamlessly across all screen sizes, including mobile phones, tablets, laptops, and desktops. Adjust layouts, typography, images, navigation, spacing, and interactive elements for each breakpoint, and prevent horizontal scrolling or overlapping content.

---

# Project Overview

* **Framework:** Next.js (App Router)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Component Library:** shadcn/ui
* **Design System:** Custom design system built on top of shadcn primitives
* **Icons:** Lucide React
* **State Management:** Context API / Hooks (feature-specific stores when required)
* **API Layer:** Service-based architecture

---

# Architecture Principles

* Follow **Atomic Design** for reusable UI components.
* Organize business logic by feature, not by UI.
* Prefer **Server Components**.
* Create Client Components only when interactivity is required.
* Keep components small, reusable, and composable.
* Avoid duplicated logic.
* Build UI using the design system rather than directly consuming shadcn components.

---

### 1. components/ui

Location:

src/components/ui

Contains the raw shadcn/ui primitives.

- Generated by the shadcn CLI.
- Kept as close as possible to upstream.
- Only wrapper components may import from this folder.

Never import these components directly from application code.

---

### 2. design-system

Location:

src/components/design-system

Contains the project specific Design System.

These components wrap the primitives from `components/ui` and apply:

- Brand colors
- Typography
- Spacing
- Border radius
- Variants
- Accessibility defaults

All application code must import design-system from this folder.


# Naming Conventions

Components

```text
PascalCase
```

Examples

```
ProductCard.tsx
UserMenu.tsx
DashboardHeader.tsx
```

Hooks

```
useSomething.ts
```

Examples

```
useAuth.ts
useDebounce.ts
```

Utilities

```
camelCase.ts
```

Examples

```
formatDate.ts
currency.ts
```

---

# Import Order

1. React
2. Next.js
3. External libraries
4. Internal aliases (`@/`)
5. Relative imports

Example:

```tsx
import { Search } from "lucide-react";

import { Button } from "@/components/atoms/ui/button";
import { cn } from "@/lib/utils";
```

---

# Accessibility

Every interactive component must:

- Support keyboard navigation.
- Include visible focus states.
- Use semantic HTML.
- Include `aria-label` where required.
- Support screen readers.

---

# Code Quality

Always:

- Prefer composition over inheritance.
- Prefer reusable components.
- Keep components under ~200 lines where practical.
- Extract repeated logic into hooks or utilities.
- Keep business logic out of UI components.
- Use strict TypeScript types.
- Avoid `any`.

---

# Performance

- Prefer Server Components.
- Lazy load heavy Client Components.
- Optimize images with `next/image`.
- Avoid unnecessary re-renders.
- Memoize expensive computations only when profiling indicates a need.

---

# General Rules

- Reuse existing components before creating new ones.
- Reuse atoms before creating molecules.
- Reuse molecules before creating organisms.
- Keep code DRY.
- Prefer maintainability over clever implementations.
- Follow the existing architecture and naming conventions consistently.
