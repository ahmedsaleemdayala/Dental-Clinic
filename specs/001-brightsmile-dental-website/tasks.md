---

description: "Task list for the BrightSmile Dental website"
---

# Tasks: BrightSmile Dental Website

**Input**: Design documents from `/specs/001-brightsmile-dental-website/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: The specification does not ask for automated tests, so there are no test-writing tasks. Each story ends
with a check against its quickstart scenarios.

**Organization**: Tasks are grouped by user story so that each story can be built and checked on its own.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an unfinished task)
- **[Story]**: The user story the task belongs to (US1 to US4)
- All paths are relative to the repository root

## Rules for every task

- Do not change `CLAUDE.md`, `.claude/` or `.specify/`.
- Follow `.specify/memory/constitution.md`. Never invent names, credentials, statistics, reviews or medical claims.
- Read the relevant guide in `node_modules/next/dist/docs/` before using a Next.js feature.
- Do not commit unless the owner asks.

---

## Phase 1: Setup

**Purpose**: Put a clean, working Next.js app in the repository root without touching protected files

- [X] T001 Record SHA-256 checksums of `CLAUDE.md`, `.claude/` and `.specify/` in a temporary file outside the repository
- [X] T002 Generate the app with `create-next-app@16.5.3` in a temporary folder named `brightsmile-dental`, using the options in the Scaffolding section of `specs/001-brightsmile-dental-website/plan.md`
- [X] T003 Copy the generated files, including `package.json`, `tsconfig.json` and `src/`, into the repository root, stopping if any file with the same name already exists
- [X] T004 Run `npm install` in the repository root to create `package-lock.json`, then run `npm run lint` and `npm run build` as a baseline
- [X] T005 [P] Remove `cacheComponents` and `partialPrefetching` from `next.config.ts` and keep the Tailwind loader rule
- [X] T006 [P] Add `.claude/settings.local.json` to `.gitignore`
- [X] T007 [P] Delete the scaffold's sample images `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg` and `public/window.svg`
- [X] T008 [P] Replace the scaffold text in `README.md` with the project purpose, a statement that the clinic is fictional, and the run, check and deploy steps from `specs/001-brightsmile-dental-website/quickstart.md`
- [X] T009 Compare the protected files with the checksums from T001 and stop if `CLAUDE.md`, `.claude/` or `.specify/` differ

**Checkpoint**: The app builds and the protected files are unchanged

---

## Phase 2: Foundational

**Purpose**: Theme, shared data and page frame needed by every story

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T010 Define the light theme tokens (colours with AA contrast, type, radius), visible focus styles and reduced-motion rules in `src/app/globals.css`, and remove the dark theme
- [X] T011 [P] Create the typed clinic details, weekday hours and time periods from data-model.md in `src/data/clinic.ts`, with the owner's WhatsApp number (ask the owner if it is not known) and marked placeholders for phone, email and location
- [X] T012 [P] Create the typed data for all six services from data-model.md in `src/data/services.ts`, with general descriptions, sample PKR prices, a `ServiceSlug` type and a lookup by slug
- [X] T013 [P] Create the list of main pages with labels and addresses in `src/data/navigation.ts`
- [X] T014 [P] Create PKR price and long date formatting in `src/lib/format.ts`
- [X] T015 [P] Create the page width wrapper in `src/components/ui/Container.tsx`
- [X] T016 [P] Create the link styled as a button, using `next/link` and a minimum height of 44px, in `src/components/ui/ButtonLink.tsx`
- [X] T017 [P] Create the page heading with one `h1` and an introduction in `src/components/ui/PageHeader.tsx`
- [X] T018 [P] Create the sample and placeholder mark in `src/components/ui/SampleBadge.tsx`
- [X] T019 [P] Create the information notice in `src/components/ui/Notice.tsx`
- [X] T020 Create the opening hours table, labelled as sample hours, in `src/components/HoursTable.tsx` (depends on T011)
- [X] T021 Create the footer with links to every main page, contact details, hours and the fictional clinic statement in `src/components/layout/Footer.tsx` (depends on T011, T013, T020)
- [X] T022 Create the navigation bar with the clinic name and book appointment button in `src/components/layout/Navbar.tsx` (depends on T013, T016)
- [X] T023 Create the root layout with fonts, `lang`, skip link, navbar, footer, `metadataBase`, title template and default description in `src/app/layout.tsx` (depends on T010, T021, T022)

**Checkpoint**: Every page has a shared frame, theme and data source

---

## Phase 3: User Story 1 - Request an appointment (Priority: P1) 🎯 MVP

**Goal**: A patient goes from the Home page to a prepared WhatsApp message

**Independent Test**: From Home, use the book appointment button, complete the form and confirm that WhatsApp opens
with every detail in the message

- [X] T024 [P] [US1] Create pure functions for the earliest date, open days, periods for a date and form validation, following data-model.md, in `src/lib/appointment.ts`
- [X] T025 [P] [US1] Create the message and `wa.me` link builder, following contracts/whatsapp-message.md, in `src/lib/whatsapp.ts`
- [X] T026 [US1] Create the form fields, labels, 500-character note limit, sensitive details advice, errors beside fields and focus on the first error in `src/components/AppointmentForm.tsx` (depends on T024)
- [X] T027 [US1] Add the WhatsApp handoff, announced message panel, copy button with a blocked-copy fallback, and retry link to `src/components/AppointmentForm.tsx` (depends on T025, T026)
- [X] T028 [US1] Read the `service` value from the address, ignoring unknown values, in `src/components/AppointmentForm.tsx` (depends on T027)
- [X] T029 [US1] Build the Contact and Appointment page with the form in `Suspense`, a `noscript` alternative, hours, contact details, location placeholder and metadata in `src/app/contact/page.tsx` (depends on T028)
- [X] T030 [P] [US1] Create the hero illustration in `public/images/hero.svg`
- [X] T031 [US1] Build the Home page hero with the book appointment button, `next/image` and metadata in `src/app/page.tsx` (depends on T030)
- [X] T032 [US1] Check the "Book from the Home page" scenarios in `specs/001-brightsmile-dental-website/quickstart.md` without sending a real message

**Checkpoint**: The main goal of the site works on its own

---

## Phase 4: User Story 2 - Find the right service (Priority: P2)

**Goal**: A patient finds a service, reads about it and requests an appointment for it

**Independent Test**: Visit all six service pages from the Services page and start a request from each with that
service already selected

- [X] T033 [P] [US2] Create one illustration for each service in `public/images/services/`, named after its slug
- [X] T034 [P] [US2] Create the service card with name, summary, image and link in `src/components/ServiceCard.tsx`
- [X] T035 [P] [US2] Create the reusable booking section with an optional service in its link in `src/components/BookingCallout.tsx`
- [X] T036 [US2] Build the Services page with all six cards and metadata in `src/app/services/page.tsx` (depends on T033, T034, T035)
- [X] T037 [US2] Build the service detail page with `generateStaticParams`, `dynamicParams = false`, metadata, marked sample price, general information notice and booking link in `src/app/services/[slug]/page.tsx` (depends on T033, T035)
- [X] T038 [US2] Add the featured services section and a link to all services to `src/app/page.tsx` (depends on T034)
- [X] T039 [US2] Check the "Find a service" scenarios in `specs/001-brightsmile-dental-website/quickstart.md`

**Checkpoint**: Stories 1 and 2 both work

---

## Phase 5: User Story 3 - Move around the site on any device (Priority: P3)

**Goal**: Visitors reach every main page on any device and recover from a wrong address

**Independent Test**: Reach every main page from the navigation at 320px and 1280px, by touch and keyboard, then open
an unknown address

- [X] T040 [P] [US3] Create the page links with `aria-current` on the current page in `src/components/layout/NavLinks.tsx`
- [X] T041 [US3] Create the mobile menu that closes on selection, Escape and page change, and returns focus to its button, in `src/components/layout/MobileMenu.tsx` (depends on T040)
- [X] T042 [US3] Add the desktop links and mobile menu to `src/components/layout/Navbar.tsx` (depends on T040, T041)
- [X] T043 [P] [US3] Create the 404 page with metadata and links to Home, Services and the appointment form in `src/app/not-found.tsx`
- [X] T044 [US3] Check the "Navigate" scenarios in `specs/001-brightsmile-dental-website/quickstart.md`; links to Story 4 pages are checked again in T058

**Checkpoint**: Navigation works on phones, computers and keyboards

---

## Phase 6: User Story 4 - Check prices, dentists and common questions (Priority: P4)

**Goal**: A patient who is still deciding finds clear and honest supporting information

**Independent Test**: Open About, Dentists, Pricing and FAQ, and confirm that each marks its sample content and leads to
the appointment form in one step

- [X] T045 [P] [US4] Create the placeholder profiles, with no invented names or qualifications, in `src/data/dentists.ts`
- [X] T046 [P] [US4] Create at least eight questions covering booking, visits, services and payment in `src/data/faqs.ts`
- [X] T047 [P] [US4] Create the neutral profile silhouette in `public/images/dentist-placeholder.svg`
- [X] T048 [P] [US4] Create the dentist card that always shows the placeholder mark in `src/components/DentistCard.tsx`
- [X] T049 [P] [US4] Create the question list with native `details` and `summary` in `src/components/FaqList.tsx`
- [X] T050 [P] [US4] Build the About page with metadata and no invented history in `src/app/about/page.tsx`
- [X] T051 [P] [US4] Build the Pricing page with the sample notice before six marked PKR prices, links to services and metadata in `src/app/pricing/page.tsx`
- [X] T052 [US4] Build the Dentists page with metadata in `src/app/dentists/page.tsx` (depends on T045, T047, T048)
- [X] T053 [US4] Build the FAQ page with metadata in `src/app/faq/page.tsx` (depends on T046, T049)
- [X] T054 [US4] Check the "Read supporting pages" scenarios in `specs/001-brightsmile-dental-website/quickstart.md`

**Checkpoint**: All four stories work

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Search, final checks and handover

- [X] T055 [P] Create the sitemap with all 13 pages in `src/app/sitemap.ts`
- [X] T056 [P] Create the robots file with a link to the sitemap in `src/app/robots.ts`
- [X] T057 [P] Create the social sharing image in `src/app/opengraph-image.tsx`
- [X] T058 Check every internal link, the HTTP status of every address in `specs/001-brightsmile-dental-website/contracts/routes.md`, and that each page has a unique title and description and one `h1`
- [X] T059 Check every page in `src/app/` at 320, 768 and 1280 pixels for sideways scrolling and hidden content
- [X] T060 Run an automated WCAG 2.2 AA check on every page in `src/app/`, complete the booking journey by keyboard only, and fix any failures
- [X] T061 Measure the loading speed of the main page types in `src/app/` against the 2.5 second target on a simulated mobile connection
- [X] T062 Review all text in `src/data/` and `src/app/` for reviews, statistics, credentials, promises, medical claims and unmarked sample content
- [X] T063 List every placeholder and sample item to replace before real use in `README.md`
- [X] T064 Run `npm run lint` and `npm run build` using `package.json`; both must pass and list all 13 pages as static
- [X] T065 Compare `CLAUDE.md`, `.claude/` and `.specify/` with the checksums from T001 again

---

## Dependencies & Execution Order

### Phase order

```text
Setup (T001-T009) → Foundational (T010-T023) → US1 → US2 → US3 → US4 → Polish (T055-T065)
```

### User story dependencies

- **US1 (P1)**: needs only the Foundational phase.
- **US2 (P2)**: its pages need only the Foundational phase. T038 edits the Home page from T031, and preselecting a
  service is complete once US1 is done.
- **US3 (P3)**: needs only the Foundational phase. Links to US4 pages work once US4 is done.
- **US4 (P4)**: its pages need only the Foundational phase. Its booking links use T035 from US2.

### Within each story

- Data, images and components come before pages.
- The story's check comes last.

## Parallel Opportunities

- **Setup**: T005 to T008 after T004
- **Foundational**: T011 to T019 together, then T020
- **US1**: T024, T025 and T030 together
- **US2**: T033, T034 and T035 together, then T036, T037 and T038
- **US3**: T040 and T043 together
- **US4**: T045 to T051 together, then T052 and T053
- **Polish**: T055, T056 and T057 together

### Parallel examples

```text
US1: "Date and validation rules in src/lib/appointment.ts"
     "Message and link builder in src/lib/whatsapp.ts"
     "Hero illustration in public/images/hero.svg"

US2: "Service illustrations in public/images/services/"
     "Service card in src/components/ServiceCard.tsx"
     "Booking section in src/components/BookingCallout.tsx"

US3: "Page links in src/components/layout/NavLinks.tsx"
     "404 page in src/app/not-found.tsx"

US4: "Placeholder profiles in src/data/dentists.ts"
     "Questions in src/data/faqs.ts"
     "Pricing page in src/app/pricing/page.tsx"
```

## Implementation Strategy

### MVP first

1. Complete Setup and Foundational.
2. Complete User Story 1, then stop and check it.
3. The result is a working booking journey. Service, supporting and 404 pages are still missing, so do not share it
   publicly yet.

### Incremental delivery

1. Add US2 so patients can find a service. This completes the owner's stated goal.
2. Add US3 for full navigation and the 404 page.
3. Add US4 for supporting information.
4. Finish Polish before deployment.
