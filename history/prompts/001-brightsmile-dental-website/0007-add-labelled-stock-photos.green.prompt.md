---
id: 0007
title: Add Labelled Stock Photos
stage: green
date: 2026-12-31
surface: agent
model: claude-opus-5-6
feature: 001-brightsmile-dental-website
branch: 001-brightsmile-dental-website
user: ahmedsaleemdayala
command: none
labels: ["images", "stock-photos", "honest-content"]
links:
  spec: specs/001-brightsmile-dental-website/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - public/images/photos/ (4 photos; hero.svg removed)
  - src/data/photos.ts, src/data/services.ts
  - src/components/StockPhotoFigure.tsx
  - src/app/page.tsx, src/app/about/page.tsx, src/app/services/[slug]/page.tsx
  - README.md, specs/001-brightsmile-dental-website/ (plan, research, data model)
tests:
  - npm run lint and npm run build
  - Browser checks for labels, layout, accessibility, booking and speed (run outside the project)
---

## Prompt

1. is main kuch picture lagaon net say utha kay dr patient kay teeth check kar raha ya koi procedure kar raha hai
2. Haan, laga do
   Charon download karke "Stock photo" label ke sath lagaunga; Dentists page waisa hi rahega

## Response snapshot

Added four free Unsplash photos to the Home, About, Dental Checkup and Teeth Cleaning pages, each labelled "Stock photo". The Dentists page is unchanged.

## Outcome

- ✅ Impact: Key pages show dental care in progress without implying real staff or patients.
- 🧪 Tests: Lint, build and browser checks passed.
- 📁 Files: Photos stored locally, with sources listed in README.md.
- 🔁 Next prompts: Review the photos on a phone.
- 🧠 Reflection: Cropping out another clinic's name badge would have cut the dentist's face, so its text was removed instead.

## Evaluation notes (flywheel)

- Failure modes observed: The first crop hid most of the X-ray on the About page; corrected.
- Graders run and results (PASS/FAIL): Lint PASS, build PASS, browser checks PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): Replace stock photos with real clinic photos when available.
