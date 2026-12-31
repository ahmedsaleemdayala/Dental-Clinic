---
id: 0004
title: BrightSmile Website Implementation Plan
stage: plan
date: 2026-12-31
surface: agent
model: claude-opus-5-6
feature: 001-brightsmile-dental-website
branch: 001-brightsmile-dental-website
user: ahmedsaleemdayala
command: /sp.plan
labels: ["plan", "nextjs", "static-site", "whatsapp"]
links:
  spec: specs/001-brightsmile-dental-website/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-brightsmile-dental-website/plan.md
  - specs/001-brightsmile-dental-website/research.md
  - specs/001-brightsmile-dental-website/data-model.md
  - specs/001-brightsmile-dental-website/quickstart.md
  - specs/001-brightsmile-dental-website/contracts/routes.md
  - specs/001-brightsmile-dental-website/contracts/whatsapp-message.md
tests:
  - Trial scaffold outside the project, lint and build passed
  - Trial static service route, known address 200 and unknown address 404
---

## Prompt

/sp.plan Use Next.js App Router, TypeScript and Tailwind CSS. Keep services, dentists and FAQs in typed data files. Use a dynamic route for service pages. Use next/image and next/link, with metadata on every page. The appointment form is client-side only and builds a wa.me link, with no data stored. Scaffold the app in the current folder without overwriting CLAUDE.md, .claude or .specify.

## Response snapshot

Planned a fully static Next.js 16.5.3 site with typed data files, one dynamic service route and a browser-only WhatsApp form. All constitution gates pass. The app will be scaffolded in a temporary folder and copied in, with checksums to prove the protected files are unchanged.

## Outcome

- ✅ Impact: The design is ready to be split into tasks.
- 🧪 Tests: Trial scaffold and route behaviour checked outside the project.
- 📁 Files: Plan, research, data model, quickstart and two contracts created.
- 🔁 Next prompts: /sp.tasks
- 🧠 Reflection: The scaffold's default Cache Components setting conflicts with true 404s for unknown services, so the plan removes it.

## Evaluation notes (flywheel)

- Failure modes observed: update-agent-context.ps1 was not run. CLAUDE.md has none of the sections it updates, so it would only rewrite the protected file.
- Graders run and results (PASS/FAIL): Constitution Check PASS before and after design.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): Generate tasks grouped by the four user stories.
