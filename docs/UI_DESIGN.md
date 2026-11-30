# UI Design — Sigap Surabaya

Status: v3 · Style: minimalistic, white base with navy text and orange accents, big headline, trust-forward · Targets: phone 375–430 px, desktop ≥ 1024 px

## Principles

1. One primary action per screen; nothing decorative on the submit path.
2. Navy headline on white, orange reserved for the single call to action and other critical cues.
3. Trust comes from clarity: receipt, tracking ID, status timeline, plain privacy note.
4. Same content on phone and desktop; only the layout changes.
5. Every screen loads without a router transition between fields — submit stays under 60 seconds.

## Color tokens

| Token | Hex | Use |
| --- | --- | --- |
| `navy-900` | `#0A1F44` | Primary text and CTA label |
| `navy-700` | `#123567` | Admin header only |
| `orange-500` | `#F97316` | Primary button, active chip, icons, focus ring, important text |
| `white` | `#FFFFFF` | Page and card background |
| `neutral` | `#F6F8FA` | Raised surfaces, inactive status steps |
| `success` / `error` | `#16A34A` / `#DC2626` | Status and inline validation only |

Contrast rule: CTA and active chips use navy text on orange; body copy uses navy at 60–70% on white. Verify any new pair before use.

## Typography

- Font: Plus Jakarta Sans (self-hosted via `next/font/google`, one variable file, no browser request to Google).
- Display: 32/40 mobile, 48/56 desktop, weight 800, navy, letter-spacing tight.
- Body: 16/24, navy at 70% or 60% on white.
- Button: 16/24 semibold. Small label: 12/16 uppercase orange eyebrow.

## Layout

**Phone (single column, max 480 px, 16 px gutters)**
- Header: wordmark + "Lapor pelanggaran lalu lintas" big title + subtitle "Selesai dalam ± 1 menit, tanpa daftar akun".
- Stack: category chips with icons → one photo button (camera or gallery) → pin → collapsed detail.
- Primary button pinned to the bottom of the viewport so it stays reachable while the map is in view.
- Landing has a fixed bottom bar with the Admin login link in the right corner.

**Desktop (≥ 1024 px, max 1120 px)**
- Two columns: form on the left (max 560 px), sticky trust panel on the right (3 bullets: "Tanpa akun", "Foto terlindungi", "Status bisa dicek").
- Admin queue uses the full width with a table; status and duplicate controls stay visible without horizontal scroll.

## Screens

**1. `/` — landing and info**
```
Sigap Surabaya
───────────────────────────────
scenery hero + white overlay
"Lihat pelanggaran? Lapor dalam satu menit."
[        Mulai lapor        ]  ← orange, navy label
───────────────────────────────
4 steps: pilih jenis → satu tombol foto (kamera/galeri) → pin lokasi → kirim + simpan kode
7 cards: lampu merah · parkir liar · putar balik · lawan arah · helm · balap liar · lainnya
3 cards: tanpa akun · foto terlindungi · status bisa dicek
FAQ (<details>): 6 pertanyaan
footer: laporan warga, bukan situs resmi pemerintah
fixed bottom bar: Admin link in the right corner
```

**2. `/lapor` — submit**
```
← Beranda
Jenis pelanggaran *
[Lampu merah] [Parkir liar]          Tanpa daftar akun
[Putar balik] [Lawan arah]           ─────────────────────────────
[Helm] [Balap liar] [Lainnya]        Foto hanya untuk penindakan
Foto bukti *  [Pilih foto]          Kode laporan diberikan setelah kirim
[ peta + pin, "Geser pin jika perlu" ]
▸ Tambah detail (opsional)
───────────────────────────────
[        Kirim laporan        ]  ← orange, navy label
```

**3. `/lapor/[id]` — receipt and status**
- White card with orange tracking ID, **Salin** button, and "Simpan kode ini untuk cek status".
- Status timeline: `Baru → Terverifikasi → Diteruskan → Selesai`, or `Ditolak` as a side exit.
- Evidence thumbnail, category, location text, server timestamp.

**4. `/admin` — review queue**
- Login: one password field, navy card on neutral background.
- Table: waktu, kategori, lokasi, foto, status, aksi. Status buttons and "Tandai duplikat" are text buttons with orange hover.

## Components

| Component | Rule |
| --- | --- |
| `CategoryChip` | ≥ 48 px tall, inline SVG icon, navy/20 border, orange fill when selected |
| `PhotoCapture` | One file input (`accept="image/*"`, no `capture`) so mobile offers camera or gallery; preview and inline file error |
| `LocationPin` | Leaflet, auto GPS, draggable, Surabaya fallback center |
| `DetailDisclosure` | Collapsed by default; only plate and notes inside |
| `PrimaryButton` | Orange, navy label, disabled until required fields exist |

## Trust and accessibility

- Wordmark: "Sigap Surabaya" text only — no emblem. No government crest or official claim; footer states this is a citizen report site.
- Privacy microcopy sits next to the photo controls, not in a separate page.
- 48 px minimum tap targets; 3 px orange focus ring; inline errors near the field.
- Loading label: "Mengirim…"; success navigates straight to the receipt.
- All copy in Indonesian. Respect reduced-motion; no modal dialogs on the submit path.

## Deferred

Dark mode, illustrations, entrance animations, custom web fonts.
