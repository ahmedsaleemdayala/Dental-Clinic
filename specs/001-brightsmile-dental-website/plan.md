# Implementation Plan: BrightSmile Dental Website

**Branch**: `001-brightsmile-dental-website` | **Date**: 2026-12-31 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-brightsmile-dental-website/spec.md`

## Summary

Build a 13-page static website where a patient finds a dental service and requests an appointment through
WhatsApp. All content comes from typed data files, and one dynamic route produces the six service pages. The
appointment form runs only in the browser, builds a `wa.me` link and stores nothing.

## Technical Context

**Language/Version**: TypeScript 5 (strict mode)
**Primary Dependencies**: Next.js 16.5.3 (App Router), React 19.3.1, Tailwind CSS 4.3
**Storage**: N/A
**Testing**: ESLint, the production build and the manual scenarios in quickstart.md
**Target Platform**: Current versions of major mobile and desktop browsers; hosted on Vercel
**Project Type**: Single Next.js project
**Performance Goals**: Main content visible within 2.5 seconds on a typical mobile connection
**Constraints**: No backend or stored data; usable from 320px wide; WCAG 2.2 AA; Node.js 20.9 or newer
**Scale/Scope**: 13 pages, a 404 page, 6 services, at least 8 FAQ items, 1 form

No open questions remain. See [research.md](./research.md) for decisions and alternatives.

## Constitution Check

Source: `.specify/memory/constitution.md` v1.0.0.

| Gate | Before design | After design | Note |
|------|---------------|--------------|------|
| I. Static Frontend Only | PASS | PASS | Every page is prerendered; no API routes or Server Actions |
| II. Type Safety and Modern Stack | PASS | PASS | Latest stable Next.js, strict TypeScript, Tailwind CSS only |
| III. Reusable Components | PASS | PASS | Shared typed components; each fact defined once; three Client Components |
| IV. Mobile-First | PASS | PASS | Checked at 320, 768 and 1280 pixels |
| V. Accessibility and SEO | PASS | PASS | Native controls, metadata on every page, sitemap and robots |
| VI. Clean Medical Design | PASS | PASS | Light palette from shared theme tokens; no dark theme |
| VII. Honest Content | PASS | PASS | Placeholder and sample marks come from the data types |
| Deployment | PASS | PASS | Standard Vercel build with no extra runtime dependencies or secrets |

## Project Structure

### Documentation (this feature)

```text
specs/001-brightsmile-dental-website/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── checklists/requirements.md
├── contracts/
│   ├── routes.md
│   └── whatsapp-message.md
└── tasks.md                 # Created later by /sp.tasks
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx           # Fonts, default metadata, skip link, navbar, footer
│   ├── globals.css          # Tailwind import and theme tokens
│   ├── page.tsx             # Home
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── services/[slug]/page.tsx
│   ├── dentists/page.tsx
│   ├── pricing/page.tsx
│   ├── faq/page.tsx
│   ├── contact/page.tsx     # Contact and Appointment
│   ├── not-found.tsx
│   ├── opengraph-image.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/              # Navbar, NavLinks, MobileMenu, Footer
│   ├── ui/                  # ButtonLink, Container, PageHeader, SampleBadge, Notice
│   ├── ServiceCard.tsx
│   ├── StockPhotoFigure.tsx
│   ├── DentistCard.tsx
│   ├── FaqList.tsx
│   ├── HoursTable.tsx
│   ├── ContactDetails.tsx
│   ├── BookingCallout.tsx
│   └── AppointmentForm.tsx
├── data/                    # clinic.ts, services.ts, dentists.ts, faqs.ts, navigation.ts, photos.ts
└── lib/
    ├── appointment.ts       # Date rules and validation
    ├── whatsapp.ts          # Message and link builder
    ├── format.ts            # PKR and date formatting
    └── site.ts              # Public site address

public/images/               # Local illustrations and labelled stock photos
```

**Structure Decision**: One Next.js project in the repository root with a `src/` folder. Pages stay thin and
combine shared components with data. Rules that need care, such as dates and the message, are pure functions in
`src/lib/`.

## Design Decisions

### Scaffolding

1. Record checksums of `CLAUDE.md`, `.claude/` and `.specify/`.
2. Run `create-next-app@16.5.3` in a temporary folder outside the repository, named `brightsmile-dental`, with
   TypeScript, Tailwind, ESLint, App Router, `src/`, npm, no git and no install.
3. Copy only the generated files into the root. Stop if a file with the same name already exists.
4. Run `npm install`, then `npm run lint` and `npm run build` as a baseline.
5. Compare the checksums. They must be identical.

Then adjust the scaffold: remove Cache Components settings, the dark theme, sample images and sample text, and
add `.claude/settings.local.json` to `.gitignore`.

### Pages and data

- `services/[slug]` uses `generateStaticParams` from the services data, `dynamicParams = false`, and
  `generateMetadata` for each service.
- All internal links use `next/link`, and all content images use `next/image`.
- Prices are formatted from one `samplePrice` field and always appear with `SampleBadge`.
- `DentistCard` always shows the placeholder mark.

### Appointment form

- The form is a Client Component inside `Suspense`. It keeps its values in component state only.
- Validation, the date rules and the message follow [data-model.md](./data-model.md) and
  [whatsapp-message.md](./contracts/whatsapp-message.md).
- Without scripts, a `noscript` message explains that the form is unavailable and points to the clinic's
  WhatsApp link.

### Navigation

- `MobileMenu` closes on selection, on Escape and when a page changes, and returns focus to its button.
- The current page is marked with `aria-current="page"`.

## Error Handling

| Situation | Behaviour |
|-----------|-----------|
| Invalid form details | Errors beside fields, focus on the first one, entries kept |
| WhatsApp does not open | Panel with the message, copy button and retry link is already visible |
| Copying is blocked | The message stays selectable, and a short explanation appears |
| No WhatsApp number set | Link opens without a recipient |
| Unknown address or service | 404 page |

## Risks

1. **Real number on a public site**: anyone can message the owner. The footer and form say the clinic is
   fictional, and the number can be removed in one place.
2. **Scaffold touches protected files**: prevented by copying from a temporary folder and comparing checksums.
3. **Sample content mistaken for real**: marks are built into shared components and checked before completion.

## Complexity Tracking

No constitution violations, so nothing needs justification.
