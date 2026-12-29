# IELTS Mastery — Targeted Academic Prep

A Khan Academy–inspired IELTS preparation platform built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Zod**, and **Vitest**.

## Implemented Modules (Phase 1)

- **Reading Logic (`reading-tfng`)**: Split-pane short academic passages for **True / False / Not Given** and **Yes / No / Not Given** with post-check evidence highlighting.
- **Grammar Drills (`grammar`)**: Subject–verb agreement, non-defining relative clauses, dangling participles, process passive voice, formal conditionals, and negative inversion.
- **Punctuation Drills (`punctuation`)**: Live sentence-preview drills for comma splices, introductory clauses, subject–verb boundaries, colons, semicolons, and possessives.
- **Linking Words & Cohesion (`linking-words`)**: Contrast, concession, cause/effect, and academic addition markers with clause-syntax explanations.
- **Academic Vocabulary (`vocabulary`)**: High-band academic collocations, IELTS paraphrasing, and context-clue drills.
- **Local Progress & Review Queue**: Mastery levels (`Not started` → `Attempted` → `Familiar` → `Proficient` → `Mastered`), daily streak tracking, and an automatic `/review` queue for missed questions—abstracted behind `ProgressRepository` so Phase 2 account sync can drop in cleanly.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — Start the local Next.js dev server
- `npm test` — Run Zod content validation and engine unit tests (Vitest)
- `npm run build` — Type-check and build the production bundle
