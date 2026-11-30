# AGENTS.md — Sigap Surabaya

Read first: `docs/ARCHITECTURE.md` → `docs/IMPLEMENTATION.md` → `docs/PRD.md` → `docs/RULES.md` → `docs/UI_DESIGN.md` → `docs/GLOSSARY.md`.

## Working principles

- Smallest change that fully solves the task. No speculative fields, options, or abstractions.
- Surgical edits: touch only what the task requires; match existing style.
- State assumptions before coding; ask when unclear; verify each step with a concrete check.
- Output shaped for an ADHD reader: next action first, numbered bounded steps, at most 5 visible items, concrete time estimates, one concrete next action at the end.

## Current setup: local prototype, cloud production

- Next.js App Router + TypeScript + Tailwind; Prisma 6 + Neon Lakebase Postgres (`DATABASE_URL` pooled, `DATABASE_URL_UNPOOLED` direct).
- Photos go to `storage/evidence/` locally or the private Neon Object Storage bucket `sigap-bukti` when `AWS_*` is set; server-chosen names, no public static URLs.
- `.neon` pins org/project/branch; `neon.ts` declares services; `neon deploy` pulls branch env into `.env`.
- Map is Leaflet + OpenStreetMap; no map API keys. Cloud mode needs the Neon S3 credentials.
- Admin is one password from `.env.local` plus a signed HttpOnly cookie. No user accounts.
- Required report data: photo, category, draggable pin. `createdAt` and tracking ID come from the server.
- UI copy is Indonesian, mobile-first, navy `#0A1F44` + orange `#F97316`, one primary action per screen.
- Keep the submit path under 60 seconds; any new field must justify itself against that budget.
- Validation stays at trust boundaries: file type/size, Surabaya bbox, category, `Lainnya` text, honeypot, per-IP cap.

## Do not do in this phase

- Do not add Google Maps, notifications, OCR, plate blurring, public report map, or full auth with roles.
- Do not expose photos through a public static URL; all reads go through the ID-checked route.
- Do not switch Prisma to v7 without asking; this app stays on Prisma 6.
- Do not add a dependency when a platform feature or an installed package already works.

## Done means

`npm run build` passes, `node scripts/selfcheck.mjs` passes, and the checklist in `docs/IMPLEMENTATION.md` is checked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
