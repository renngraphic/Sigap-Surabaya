# PRD — Sigap Surabaya

Status: v1 baseline · Source: 3-round design interview (2026-11-30)

## Problem

Residents see traffic violations in Surabaya but lack a fast way to report them. Existing reporting asks for too much information, so people give up. The government needs photo evidence, a category, and a location to act.

## Goal

Let anyone submit an actionable report in **under 60 seconds** on a phone, with no login and almost no typing.

## Users

- **Pelapor** — resident witnessing a violation; anonymous, has a tracking ID only.
- **Admin** — government reviewer; one shared password from an environment variable.

## Scope v1

1. Anonymous, single-screen reporting flow (photo + category + location).
2. Optional plate number and notes, collapsed by default.
3. Tracking ID with a public status page.
4. Admin review queue with status transitions and duplicate flag.
5. Local SQLite database and evidence photos on disk; Indonesian (id-ID) UI.

## User stories

- As a Pelapor, I pick a category, take a photo, confirm the pin, and submit without typing.
- As a Pelapor, I get a receipt with a tracking ID and can check status later without logging in.
- As an Admin, I see new reports with photo and location, set a status, and mark likely duplicates.

## Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-1 | 7 large category chips: Lampu merah, Parkir liar, Putar balik ilegal, Lawan arah, Tidak pakai helm, Balap liar, Lainnya | P0 |
| FR-2 | `Lainnya` reveals a short free-text field | P0 |
| FR-3 | One photo button (`accept="image/*"`, no `capture`) so mobile offers camera or gallery; preview and retake | P0 |
| FR-4 | Pin auto-placed from device GPS; draggable/tappable on Leaflet map; Surabaya fallback center if GPS denied | P0 |
| FR-5 | Server records submission time (never client time) | P0 |
| FR-6 | Plate and notes are optional and hidden behind "Tambah detail" | P1 |
| FR-7 | Submit disabled until photo + category + pin exist | P0 |
| FR-8 | Receipt with unique tracking ID; `/lapor/[id]` shows status and photo | P0 |
| FR-9 | Admin login, queue, status buttons, duplicate flag | P0 |
| FR-10 | Photos served only through an ID-checked app route; no public static URL | P0 |

## Non-functional requirements

- **NFR-1** Median submit time ≤ 60 s; no step navigation, no account creation.
- **NFR-2** Mobile-first, 48 px minimum tap targets, all copy in Indonesian.
- **NFR-3** Evidence photos are never publicly listable or guessable.
- **NFR-4** Reject non-image files, files > 10 MB, and coordinates outside Surabaya.
- **NFR-5** Runs locally with `npm run dev`; no cloud account, API key, or hosting required.

## Success metrics

- Median time from page load to successful submit < 60 s.
- Every stored report has photo, category, timestamp, and in-city coordinates by validation.
- Admin can decide and forward a report from the queue without contacting the reporter.

## Out of scope for v1

Public accounts, notifications/emails, reporter contact field, OCR plate reading, plate blurring, public report map, multi-agency routing, native mobile app, agency API integration.

## Assumptions and risks

- Tracking ID replaces any contact channel; no follow-up notifications in v1.
- Dense-city GPS can be off by tens of meters; the editable pin is the mitigation.
- Anonymous endpoints attract spam; server validation plus a basic per-IP submission cap is the mitigation.
- Admin forwards reports to the agency manually; no agency system integration yet.
- Local prototype only: public deployment later needs Postgres and private cloud storage (see `ARCHITECTURE.md`).
