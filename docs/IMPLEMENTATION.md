# Implementation — Sigap Surabaya

Plain-language steps with exact files. Follow `PRD.md`, `RULES.md`, `UI_DESIGN.md`, and `GLOSSARY.md`.

Current setup: Neon Postgres, private Neon Object Storage, and Vercel. See `DEPLOY.md`; the steps below are the original local-prototype record.

## Before you start

- Install Node.js 20 or newer and npm. Use VS Code or any editor.
- Total time: about **4 hours** (30 min + 1.5 h + 1 h + 45 min + 30 min).
- Run everything from `E:\Sigap-Surabaya` in a terminal.

## Step 1 — Set up the project (~30 min)

1. Run `npx create-next-app@latest . --ts --tailwind --app` and accept the defaults.
2. Install packages: `npm install prisma @prisma/client leaflet react-leaflet` then `npm install -D @types/leaflet tsx`.
3. Create `prisma/schema.prisma` from `ARCHITECTURE.md` (use `provider = "sqlite"`).
4. Create `.env.local` and `.gitignore` exactly as shown in `ARCHITECTURE.md`.
5. Run `npx prisma migrate dev --name init` and `npm run dev`.

**Verify:** `prisma/dev.db` exists, and `http://localhost:3000` opens.

## Step 2 — Report form and saving (~1.5 h)

1. `app/page.tsx`: category chips, camera input, Leaflet pin, collapsed "Tambah detail", orange sticky submit button (`UI_DESIGN.md`).
2. `lib/validation.ts`: file type/size, Surabaya bbox, category, `Lainnya` text, honeypot.
3. `lib/tracking.ts`: `SS-YYYYMMDD-XXXXXX` from server time and random characters.
4. `lib/storage.ts`: write photo to `storage/evidence/` using the tracking code as the file name.
5. `app/api/reports/route.ts`: read the multipart form, validate, save photo, insert row, return the tracking code.

**Verify:** submit a real photo, then open `npx prisma studio` and confirm one row with photo, category, pin, time, and a valid code. Bad file, out-of-city pin, and empty `Lainnya` are rejected.

## Step 3 — Admin queue (~1 h)

1. `lib/auth.ts`: `requireAdmin()` verifies the signed cookie from `lib/auth.ts` helpers.
2. `app/api/admin/login/route.ts`: compare the password with `SIGAP_ADMIN_PASSWORD`, set a signed HttpOnly cookie.
3. `app/admin/login/page.tsx` and `app/admin/page.tsx`: login form and report table with photo thumbnails.
4. `app/api/admin/reports/[id]/route.ts`: `PATCH` for status changes and duplicate flag.

**Verify:** opening `/admin` without login redirects; after login, changing a status survives a page reload.

## Step 4 — Receipt and photo access (~45 min)

1. `app/lapor/[id]/page.tsx`: tracking ID, copy button, status timeline, category, location, time.
2. `app/api/reports/[id]/photo/route.ts`: look up the row, then stream the matching file from `storage/evidence/`.

**Verify:** a valid code shows the photo; a random code shows 404; there is no public static URL for the image.

## Step 5 — Self-check (~30 min)

1. Create `scripts/selfcheck.mjs` using only Node's `fetch`: submit a tiny valid PNG, read the returned code, check `/lapor/<code>` returns 200, check the photo route returns 200, and check a random code returns 404.
2. Run `npx prisma generate`, `npm run build`, and `node scripts/selfcheck.mjs` while `npm run dev` is running.

**Verify:** build passes and all four assertions in the self-check pass.

## Commands

```
npx create-next-app@latest . --ts --tailwind --app
npm install prisma @prisma/client leaflet react-leaflet
npm install -D @types/leaflet tsx
npx prisma migrate dev --name init
npx prisma generate
npm run dev
npx prisma studio
npm run build
node scripts/selfcheck.mjs
```

## Done means

- [x] Report saves with photo, category, server time, and in-city pin
- [x] Unknown tracking code returns 404
- [x] Photo only comes from the ID-checked route
- [x] Admin login required for every admin page and action
- [x] `npm run build` and the self-check pass

## Deferred on purpose

Notifications, OCR, accounts, public map. See `ARCHITECTURE.md` and `DEPLOY.md` for the deployed Neon/Vercel setup.
