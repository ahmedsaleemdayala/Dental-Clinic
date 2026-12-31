<!--
Sync Impact Report
- Version change: (unversioned template) → 1.0.0
- Bump rationale: first ratified constitution; all template placeholders replaced.
- Modified principles: none (initial adoption)
- Added principles:
  - I. Static Frontend Only
  - II. Type Safety and Modern Stack
  - III. Reusable Components
  - IV. Mobile-First Responsive Design
  - V. Accessibility and SEO
  - VI. Clean Medical Design
  - VII. Honest Content (NON-NEGOTIABLE)
- Added sections: Technology and Deployment Constraints; Development Workflow and Quality Gates
- Removed sections: none
- Templates:
  - ✅ updated: .specify/templates/plan-template.md (Constitution Check gates, source layout)
  - ✅ updated: .specify/templates/spec-template.md (Content Inputs section)
  - ✅ updated: .specify/templates/tasks-template.md (path conventions, sample tasks, final gates)
  - ✅ no change needed: CLAUDE.md (already refers to this file)
  - n/a: .specify/templates/commands/ (directory does not exist in this project)
- Follow-up TODOs: none
-->

# Dental Clinic Website Constitution

## Core Principles

### I. Static Frontend Only

- The project MUST be a multi-page website in which each primary page has its own URL.
- The project MUST NOT include a database, a custom backend, API route handlers, Server Actions,
  or any login or user account feature.
- Every page MUST be statically renderable at build time. Content MUST live in the repository.
- The site MUST NOT collect or store patient data. Contact MUST work through direct channels such
  as phone, email or map links.
- A form MUST NOT show a success message for a submission that was not delivered.

Rationale: a static site is cheap to host, quick to load, and carries no patient data risk.

### II. Type Safety and Modern Stack

- The site MUST use the latest stable Next.js release, as of project setup, with the App Router.
  Canary, beta and release candidate versions MUST NOT be used.
- All application code MUST be TypeScript with `strict: true`.
- `any`, `@ts-ignore` and lint-disable comments MUST NOT be used without a comment that explains why.
- Styling MUST use Tailwind CSS. Another styling system MUST NOT be added.

Rationale: strict types and one styling system catch mistakes early and keep the code consistent.

### III. Reusable Components

- UI that appears in more than one place MUST be a shared component with typed props.
- Clinic details (name, phone, address, hours) and repeated content such as services MUST be
  defined once in typed data files and imported wherever they are shown.
- Components MUST be Server Components by default. `"use client"` MUST be limited to the smallest
  component that needs interactivity.
- Abstractions MUST serve a current need. Speculative components MUST NOT be added.

Rationale: a single source for UI and content keeps pages consistent and makes updates safe.

### IV. Mobile-First Responsive Design

- Base styles MUST target small screens, with larger layouts added through Tailwind breakpoints.
- Every page MUST work from 320px wide upward with no horizontal scrolling and no hidden content
  or features.
- Primary touch targets MUST be at least 44 by 44 CSS pixels.

Rationale: visitors must be able to find and contact the clinic from any device.

### V. Accessibility and SEO

- Pages MUST meet WCAG 2.2 level AA, including semantic HTML, keyboard access, visible focus and
  sufficient colour contrast.
- Every image MUST have suitable alternative text, or an empty `alt` when it is decorative.
- Animation MUST respect the `prefers-reduced-motion` setting.
- Every page MUST have a unique title, a unique meta description, exactly one `h1` and a logical
  heading order.
- The site MUST provide a sitemap, a robots file and Open Graph metadata.
- Structured data MUST contain only facts that are true and visible on the site.

Rationale: patients of all abilities must be able to use the site, and search is a main way to
find a clinic.

### VI. Clean Medical Design

- The site MUST use a light colour palette, clear typography and generous white space.
- Colours, type and spacing MUST come from shared Tailwind theme tokens, not one-off values.
- Decoration MUST NOT compete with the content or the main contact action.

Rationale: a calm and consistent design makes information easy to find.

### VII. Honest Content (NON-NEGOTIABLE)

- The site MUST NOT contain invented reviews, testimonials, ratings, statistics, awards,
  credentials, staff members or before-and-after results.
- The site MUST NOT make medical claims, promise outcomes, or use wording such as "painless",
  "guaranteed" or "best". Service descriptions MUST be general and informational.
- Missing clinic facts MUST be shown as clearly marked placeholders and MUST be listed for the
  owner to replace before launch.
- Stock or generated images MUST NOT be presented as the real clinic, staff or patients.

Rationale: false health information can harm patients and expose the clinic to legal risk.

## Technology and Deployment Constraints

- The approved stack is Next.js (App Router), TypeScript, Tailwind CSS, ESLint and npm.
- A new runtime dependency MUST be justified in the feature plan. Built-in Next.js features such as
  `next/image`, `next/font` and the Metadata API MUST be preferred.
- The site MUST deploy to Vercel with the standard Next.js build and no custom server.
- Secrets MUST NOT be committed. The site MUST build without any secret values.

## Development Workflow and Quality Gates

- Work MUST follow this order: specification, plan, tasks, implementation.
- Every plan MUST complete the Constitution Check before design and again after it.
- A change is complete only when all of these gates pass:
  1. `npm run lint` finishes without errors.
  2. `npm run build` finishes without errors, including type checking.
  3. Affected pages are checked at mobile, tablet and desktop widths.
  4. Affected pages are checked for keyboard access, headings, alternative text and metadata.
  5. Content is checked against Principle VII.
- Lint and type errors MUST be fixed. They MUST NOT be bypassed through build configuration.
- Automated tests are optional unless the feature specification asks for them.

## Governance

- This constitution takes precedence over other project practices and templates.
- An amendment MUST be made in this file, explain its reason in the Sync Impact Report, be approved
  by the project owner, and update every affected template in the same change.
- Versions follow semantic versioning:
  - MAJOR: a principle is removed or redefined in an incompatible way.
  - MINOR: a principle or section is added or materially expanded.
  - PATCH: wording is clarified without changing meaning.
- Compliance MUST be reviewed in each plan and before each merge or deployment. An exception MUST be
  recorded in the plan's Complexity Tracking table. Principle VII allows no exceptions.
- `CLAUDE.md` provides day-to-day guidance for development agents.

**Version**: 1.0.0 | **Ratified**: 2026-12-31 | **Last Amended**: 2026-12-31
