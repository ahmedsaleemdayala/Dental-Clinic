---
id: 0001
title: Dental Clinic Website Constitution
stage: constitution
date: 2026-12-31
surface: agent
model: claude-opus-5-6
feature: none
branch: master
user: ahmedsaleemdayala
command: /sp.constitution
labels: ["constitution", "nextjs", "tailwind", "accessibility", "honest-content"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
  - .specify/templates/plan-template.md
  - .specify/templates/spec-template.md
  - .specify/templates/tasks-template.md
tests:
  - none (documentation change)
---

## Prompt

/sp.constitution Multi-page dental clinic website. Rules: Next.js (latest stable, App Router), TypeScript strict mode, Tailwind CSS. No database, no backend, no login. Reusable components. Mobile-first and fully responsive. Accessible and SEO friendly. Clean medical design with light colors. No fake reviews, statistics or medical claims. npm run build and lint must pass without errors. Deployable on Vercel.

## Response snapshot

Ratified constitution v1.0.0 with seven principles: Static Frontend Only, Type Safety and Modern Stack, Reusable Components, Mobile-First Responsive Design, Accessibility and SEO, Clean Medical Design, and Honest Content (non-negotiable). Added stack and Vercel constraints, quality gates and governance. Aligned the plan, spec and tasks templates.

## Outcome

- ✅ Impact: The project has testable rules that later specs, plans and tasks are checked against.
- 🧪 Tests: None run; documentation only.
- 📁 Files: Constitution written and three templates updated.
- 🔁 Next prompts: /sp.specify to describe the pages and content.
- 🧠 Reflection: "No backend" rules out a contact form that submits to the site itself, so contact uses direct channels.

## Evaluation notes (flywheel)

- Failure modes observed: The create-phr.sh script is not included in the PowerShell template, so this record was written directly.
- Graders run and results (PASS/FAIL): Placeholder, version and date checks on the constitution.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): Supply real clinic details with the first specification.
