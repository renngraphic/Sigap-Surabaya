# Rules — Sigap Surabaya

These are the rules the implementation must enforce.

## Report rules

1. **R1 — Required fields**: photo, category, and pin are mandatory. Submit is disabled otherwise.
2. **R2 — Optional fields**: plate and notes stay hidden behind "Tambah detail"; `Lainnya` requires a short text value.
3. **R3 — Time**: `createdAt` is set by the server; client-supplied time is never trusted.
4. **R4 — Place**: coordinates must fall inside Surabaya (rough bbox lat −7.45…−7.15, lng 112.65…112.90).
5. **R5 — Upload**: JPEG/PNG/WEBP only, ≤ 10 MB; validation runs in the browser and again on the server before the row is written.

## Identity and status rules

6. **R6 — Tracking**: server generates `SS-YYYYMMDD-XXXXXX` (uppercase random suffix); never accept a client-provided code.
7. **R7 — Status flow**: `BARU → TERVERIFIKASI → DITERUSKAN → SELESAI`; `DITOLAK` is a terminal side exit. Only admin can change status.
8. **R8 — Duplicates**: admin-only. Marking a duplicate sets `duplicateOfId`; the reporter sees no warning and is never blocked.
9. **R9 — Admin access**: one password from `SIGAP_ADMIN_PASSWORD`; signed HttpOnly cookie; `/admin` and `/api/admin/*` check it.

## Privacy and safety rules

10. **R10 — Photos**: local folder `storage/evidence/` only; no public static URLs; access through `/api/reports/[id]/photo` after a valid tracking code or admin session is checked.
11. **R11 — Spam**: honeypot field plus an in-memory per-IP submission cap on `POST /api/reports`.
12. **R12 — Content**: all UI copy in Indonesian; no reporter contact data is collected in v1.

## Change rules

13. **R13 — Speed budget**: any new field must justify why it is required; the 60-second target wins over extra data.
14. **R14 — Scope**: no public accounts, no notifications, no OCR, no plate blurring, no cloud storage in v1.
15. **R15 — Prototype boundary**: SQLite plus disk storage only; public deployment requires Postgres and a private bucket per `ARCHITECTURE.md`.
16. **R16 — Deletion**: admin-only hard delete removes the report row, clears duplicate links to it, and deletes its stored photo after confirmation. This cannot be undone.
