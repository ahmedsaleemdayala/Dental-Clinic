# Research: BrightSmile Dental Website

**Date**: 2026-12-31 | **Plan**: [plan.md](./plan.md)

Versions were read from the npm registry. Framework behaviour was checked in the documentation shipped with
Next.js 16.5.3 and in a trial app created outside this project.

## 1. Versions

- **Decision**: Next.js 16.5.3, React 19.3.1, Tailwind CSS 4.3 and ESLint 10, with TypeScript 5 as set by
  the official scaffold.
- **Rationale**: 16.5.3 is the npm `latest` release. The scaffold's own versions pass lint and build together.
- **Alternatives considered**: TypeScript 7 is newer, but the scaffold does not select it. Next.js canary and
  preview releases are ruled out by the constitution.

## 2. Scaffolding without overwriting project files

- **Decision**: Run `create-next-app` in a temporary folder with `--skip-install`, copy the generated files
  into the repository root one by one, then run `npm install` in the root.
- **Rationale**: The scaffold does not run in a folder that already holds unrelated files, and the folder name
  `Dental-Clinic` is not a valid npm package name because of its capital letters. Copying also makes it certain
  that `CLAUDE.md`, `.claude/`, `.specify/`, `specs/`, `history/` and `.git/` are not touched.
- **Finding**: The scaffold creates `AGENTS.md`, and `next dev` keeps a managed block in that file. Neither
  writes to `CLAUDE.md`.
- **Alternatives considered**: Moving the protected folders away and back (risky); a subfolder (the owner asked
  for the current folder).

## 3. Rendering mode

- **Decision**: Remove `cacheComponents` and `partialPrefetching` from the scaffolded `next.config.ts`.
  Prerender every page, and use `dynamicParams = false` on the service route.
- **Rationale**: All content is known at build time, so there is nothing to cache or stream. `dynamicParams` is
  not available with Cache Components, and it is what makes an unknown service address a true 404. Without
  Cache Components, leaving the form page also discards what was typed, which suits FR-023.
- **Alternatives considered**: Keep Cache Components and call `notFound()`. This handles unknown addresses at
  request time and adds concepts the site does not need.

## 4. Opening WhatsApp

- **Decision**: On a valid submit, open `https://wa.me/<digits>?text=<encoded message>` in a new tab with
  `window.open`, then always show a panel with the message, a copy button and a link to try again.
- **Rationale**: The call runs directly in the submit event, so browsers normally allow it. With `noopener` the
  page cannot tell whether the tab opened, so the panel is always shown instead of guessing. With no number set,
  `https://wa.me/?text=...` lets the visitor choose a chat.
- **Alternatives considered**: `whatsapp://` links (fail without the app); navigating the same tab (loses the
  page and its guidance); the WhatsApp Business API (needs a backend).

## 5. Preselecting a service

- **Decision**: Booking links use `/contact?service=<slug>`. The form reads it with `useSearchParams` inside a
  `Suspense` boundary and ignores unknown values.
- **Rationale**: The page stays static, and the link works when shared. The build fails without the boundary.
- **Alternatives considered**: Reading `searchParams` in the page (makes the page render on each request); a
  separate form page for each service (duplication).

## 6. Dates

- **Decision**: Use the native date input. Work out the earliest date in the browser after the page loads, handle
  dates as local `YYYY-MM-DD` values, and check closed days in validation.
- **Rationale**: Native inputs are accessible and need no dependency. A date worked out at build time would go
  stale. Native inputs cannot disable single weekdays, so Sunday is explained by an error message.
- **Alternatives considered**: A date picker library (extra dependency and accessibility risk).

## 7. Interactive parts

- **Decision**: Only the mobile menu, the current-page indicator and the appointment form are Client Components.
  FAQ answers use native `<details>` and `<summary>`.
- **Rationale**: Less JavaScript, and content works without scripts. The footer has ordinary links to every main
  page, so navigation also works without scripts.
- **Alternatives considered**: A component library or form library (not justified for one form).

## 8. Images

- **Updated on 2026-12-31**: At the owner's request, four free Unsplash photos are used on the Home, About, Dental
  Checkup and Teeth Cleaning pages. Each is stored locally and always labelled "Stock photo". Dentist profiles
  keep the silhouette, so nobody in a photo is taken for a real member of staff.
- **Decision**: Elsewhere, use simple illustrations made for this project, stored as local files and shown with `next/image`.
  Dentist profiles use a neutral silhouette. Use `preload` for the hero image, because `priority` is deprecated
  since Next.js 16.
- **Rationale**: The licence is clear, and the label keeps stock photos from being mistaken for the real clinic or
  staff (Principle VII).
- **Alternatives considered**: Unlabelled stock photos (conflicts with Principle VII); generated photos.

## 9. Metadata and search

- **Decision**: Set defaults and a title template in the root layout, and a unique title and description on every
  page. Generate `sitemap.xml`, `robots.txt` and one social image at build time. Take the site address from
  `NEXT_PUBLIC_SITE_URL`, then from Vercel's production address, then from localhost. Add no structured data.
- **Rationale**: The build needs no secret or required setting. Structured data describing a real dentist would
  be false for a fictional clinic.
- **Alternatives considered**: `Dentist` structured data (untrue facts); a fixed address (not known yet).

## 10. Contact details

- **Decision**: Keep contact details in `src/data/clinic.ts`. Only the WhatsApp number is real, and it comes from
  `NEXT_PUBLIC_WHATSAPP_NUMBER`. Phone, email and location appear as marked placeholder text and are not links.
- **Rationale**: Placeholder links could reach a stranger. Visitors can see the number on the site by design, but
  the repository is public, so the number stays out of the code. The build works without it.
- **Alternatives considered**: The number in the data file (publishes it in the repository and its history).

## 11. Testing

- **Decision**: No test framework. Check with lint, build and the scenarios in [quickstart.md](./quickstart.md).
- **Rationale**: The specification does not ask for automated tests. The date and message rules are kept as pure
  functions in `src/lib/`, so tests can be added later.
- **Alternatives considered**: Vitest and Playwright (useful if the site grows).
