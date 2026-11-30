# UI Design — Sigap Surabaya

Status: v4 · Direction: minimal, Apple-like editorial — white canvas, generous space, navy type, blue for interaction, orange for the single action · Targets: phone 375–430 px, desktop ≥ 1024 px

## Principles

1. One primary action per screen; nothing decorative on the submit path.
2. Blue is the system colour: links, selection, focus, active status, icons.
3. Orange is the accent: primary button, map pin, one small trust dot. No orange body text.
4. Trust comes from clarity: receipt, tracking code, status timeline, plain privacy note.
5. Same content on phone and desktop; only the layout changes. Submit stays under 60 seconds.
6. Assets come from `assets/`: the Traffic Alert Emblem and Surabaya scenery (served from `public/emblem.png` and `public/hero-scenery.jpg`). `surabaya-logo.png` stays unused.

## Color tokens

| Token | Hex | Use |
| --- | --- | --- |
| `navy` | `#0A1F44` | Primary text and CTA label |
| `blue` | `#0B5FFF` | Links, chips, focus ring, active status, icons |
| `blue-soft` | `#EEF4FF` | Selected surfaces, icon wells, inactive timeline labels |
| `line` | `#DCE5F2` | Hairlines and borders |
| `orange` | `#F97316` | Primary button, map pin, trust dot |
| `white` | `#FFFFFF` | Page and card background |
| `neutral` | `#F5F8FD` | Raised surfaces, inactive status steps |
| `success` / `error` | `#16A34A` / `#DC2626` | Status and inline validation only |

Contrast: blue on white is 5.13:1; navy on orange is 5.80:1. Small text stays navy or blue, never orange on white.

## Typography

- Font: Plus Jakarta Sans, self-hosted via `next/font/google` — no browser request to Google.
- Display: 40/44 mobile, 56/60 desktop, weight 800, navy, letter-spacing tight.
- Body: 16/24, navy at 70% on white.
- Small label: 13/18 semibold blue, sentence case. No all-caps eyebrows.

## Layout

**Phone (single column, max 480 px, 16 px gutters)**

- Landing: small emblem + wordmark, large headline, photo hero with floating Surabaya pin note.
- Form stack: category chips (uniform 64 px) → one photo button (camera or gallery) → pin → collapsed detail.
- Primary button pinned to the bottom of the viewport so it stays reachable while the map is in view.
- Landing has a fixed bottom bar with the Admin login link in the right corner.

**Desktop (≥ 1024 px, max 1120 px)**

- Two columns: form on the left (max 560 px), sticky trust panel on the right.
- Landing sections use hairline dividers, not stacked cards.
- Admin queue uses the full width with a table; status and duplicate controls stay visible without horizontal scroll.

## Screens

**1. `/` — landing and info**

```
[emblem] Sigap Surabaya
──────────────────────────────
headline + blue label + orange pill CTA
Surabaya scenery with small floating pin note
──────────────────────────────
4 steps in one hairline grid
7 violation rows with blue icon wells
3 trust columns with blue top rules
6 FAQ <details>
tracking search: kode laporan → /lapor/[id]
footer: laporan warga, bukan situs resmi pemerintah
fixed bottom bar: Admin link in the right corner
```

**2. `/lapor` — submit**

```
← Beranda
Sigap Surabaya
Lapor Pelanggaran Lalu Lintas
Jenis pelanggaran *  [7 uniform chips, blue when selected]
Foto bukti *         [Pilih foto]
[ peta + pin, "Geser pin jika perlu" ]
▸ Tambah detail (opsional)
──────────────────────────────
[        Kirim laporan        ]  ← orange, navy label
```

**3. `/lapor/[id]` — receipt and status**

- `← Beranda` link returns to the landing page.
- Neutral card with navy tracking code and a 44 px **Salin** button.
- Status timeline: `Baru → Terverifikasi → Diteruskan → Selesai`, or `Ditolak` as a side exit. Active steps use blue-soft.
- Evidence thumbnail, category, location text, server timestamp.

**4. `/admin` — review queue**

- `← Beranda` link returns to the landing page.
- Login: one password field in a quiet white card.
- Table: waktu, kategori, lokasi, foto, status, aksi. Active status pills use blue; other controls use blue hover.
- Each row has a red **Hapus** button with a browser confirm; it permanently removes the report and its photo.

## Components

| Component | Rule |
| --- | --- |
| `CategoryChip` | 64 px tall, inline SVG icon, line border, blue-soft fill when selected, `aria-pressed` |
| `PhotoCapture` | One file input (`accept="image/*"`, no `capture`) so mobile offers camera or gallery; preview and inline file error |
| `LocationPin` | Leaflet, auto GPS, draggable orange pin, Surabaya fallback center |
| `DetailDisclosure` | Collapsed by default; only plate and notes inside |
| `PrimaryButton` | Orange pill, navy label, disabled until required fields exist |
| `TrackingSearch` | Server Action on the landing page; normalises code to uppercase and redirects to `/lapor/[id]` |
| `FocusRing` | 2 px blue outline, 3 px offset |

## Trust and accessibility

- Emblem is a small 40 px mark in the landing header and a 28 px mark in the footer; no government crest or official claim. Footer states this is a citizen report site.
- Privacy microcopy sits next to the photo controls, not in a separate page.
- 44 px minimum tap targets; inline errors use `role="alert"`.
- Loading label: "Mengirim…"; success navigates straight to the receipt.
- All copy in Indonesian. Respect reduced-motion; no modal dialogs on the submit path.

## Deferred

Dark mode, illustrations, entrance animations, public report map.
