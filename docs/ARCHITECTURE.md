# Architecture — Sigap Surabaya (local prototype)

Status: local prototype, runs on your computer only · Written in plain language with exact file paths

> Prototype choice: SQLite + photos on disk. `PRD.md`, `RULES.md`, and `GLOSSARY.md` are aligned with this setup. Cloud hosting and storage are only future upgrades.

## The whole system in one picture

```
Phone or desktop browser
        │
        │  pages you see:  /   /lapor   /lapor/[id]   /admin
        ▼
Next.js app  (one program: pages + behind-the-scenes routes)
        │
        ├── reads/writes ──► prisma/dev.db        (reports, like a spreadsheet)
        └── writes ───────► storage/evidence/     (photos, not public URLs)
```

Nothing leaves your computer. No cloud account, no API key, no monthly bill.

## Words used below

| Term | Plain meaning |
| --- | --- |
| **Page** | What you see in the browser, e.g. the report form. |
| **API route** | A behind-the-scenes door the browser calls to save or fetch data. |
| **Prisma** | A translator: your app talks to it, it talks to the database. |
| **SQLite** | A database stored in one file (`prisma/dev.db`). |
| **Migration** | A recorded change to the database shape, so it can be recreated. |
| **Cookie** | A small value the browser stores to remember "admin is logged in". |

## The five pieces and why

1. **Next.js + TypeScript + Tailwind** — one app serves pages and handles submissions; no separate backend.
2. **Prisma + SQLite** — reports live in `prisma/dev.db`; no database server to install.
3. **Photos in `storage/evidence/`** — named by tracking ID, never by the file name a user chose. The app decides who can read them.
4. **Leaflet + OpenStreetMap** — free map for the location pin; no Google API key.
5. **One env password + signed cookie** — `/admin` stays private without building user accounts.

## What is stored

`prisma/schema.prisma` — SQLite does not support Prisma enums, so `status` is plain text checked in code (RULES R7):

```
model Report {
  id            String   @id @default(cuid())
  trackingCode  String   @unique      // SS-YYYYMMDD-XXXXXX
  category      String                 // enum key as text
  categoryOther String?
  plate         String?
  notes         String?
  lat           Float
  lng           Float
  photoKey      String                 // e.g. SS-20261130-A1B2C3.jpg
  status        String   @default("BARU")
  duplicateOfId String?
  createdAt     DateTime @default(now())
  updatedAt     DateTime @updatedAt
}
```

## What happens when someone submits

1. Browser sends one multipart form to `POST /api/reports` (photo + fields together).
2. The route checks file type/size, category, Surabaya bounding box, and honeypot (RULES R1–R5, R11).
3. The photo is written to `storage/evidence/<trackingCode>.<ext>` with a server-chosen name and extension.
4. A row is written to SQLite with the server's current time and a new tracking code.
5. The browser goes to `/lapor/<trackingCode>` showing the receipt.

## Other flows

- **Check status:** `/lapor/[id]` reads the row by tracking code; `/api/reports/[id]/photo` reads the file from disk and streams it only after finding a matching row. Unknown code → 404.
- **Admin:** `POST /api/admin/login` checks the env password and sets a signed HttpOnly cookie. Every admin page and route calls `requireAdmin()` in `lib/auth.ts`. There is no middleware — one helper is easier to follow and avoids Edge-runtime crypto limits.
- **Status/duplicate:** `PATCH /api/admin/reports/[id]` updates `status` or `duplicateOfId`.

## Files you will create

| Path | Job |
| --- | --- |
| `app/page.tsx` | Public landing page: hero, info cards, FAQ |
| `app/lapor/page.tsx` | Report form (phone and desktop layouts) |
| `app/lapor/[id]/page.tsx` | Receipt + status timeline |
| `app/admin/login/page.tsx`, `app/admin/page.tsx` | Admin login and queue |
| `app/api/reports/route.ts` | Accept a new report |
| `app/api/reports/[id]/photo/route.ts` | Serve a photo only to a valid code |
| `app/api/admin/login/route.ts`, `app/api/admin/reports/[id]/route.ts` | Admin login, status/duplicate updates, and hard delete |
| `components/violation-icon.tsx` | Inline SVG icons for the seven categories |
| `lib/db.ts`, `lib/auth.ts`, `lib/tracking.ts`, `lib/validation.ts`, `lib/storage.ts` | Shared helpers |
| `prisma/schema.prisma`, `prisma/dev.db` | Database shape and the actual data file |
| `storage/evidence/` | Photo files (kept out of git) |
| `.env.local`, `.gitignore` | Local secrets and ignored files |

## Local settings

`.env.local` (never commit this file):

```
DATABASE_URL="file:./dev.db"
SIGAP_ADMIN_PASSWORD="choose-a-password"
SESSION_SECRET="a-long-random-string"
```

`.gitignore` must include `.env.local`, `prisma/dev.db`, `prisma/dev.db-journal`, `storage/evidence/*`, and `!storage/evidence/.gitkeep`.

## Deliberately not in the prototype

Public hosting, Google Maps, user accounts, notifications, OCR, public report map.

## Neon backend (implemented)

- Database: `prisma/schema.prisma` uses `provider = "postgresql"`. Prisma Client connects with Neon's pooled `DATABASE_URL`; schema changes use the direct `DATABASE_URL_UNPOOLED` from `directUrl`. Prisma 6 stays in place — upgrading to Prisma 7 needs a separate decision.
- Provisioning: `neon.ts` declares Postgres and the private `sigap-bukti` bucket; `neon deploy` applied both and pulled branch env into `.env`. See `docs/DEPLOY.md`.
- Photos: when all four `AWS_*` values are present, `lib/storage.ts` uses the private Neon Object Storage bucket through `@aws-sdk/client-s3` with path-style addressing; otherwise it writes to `storage/evidence/`. Reads still go through `/api/reports/[id]/photo`, so no public bucket URL exists.

Not yet shared in production: the in-memory per-IP cap (RULES R11) resets per serverless instance.
