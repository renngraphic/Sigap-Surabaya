# UI Design — Sigap Surabaya

Status: v1 · Style: minimalistic, high-contrast dark blue + orange, big headline, trust-forward · Targets: phone 375–430 px, desktop ≥ 1024 px

## Principles

1. One primary action per screen; nothing decorative on the submit path.
2. Big navy headline, orange reserved for the single call to action.
3. Trust comes from clarity: receipt, tracking ID, status timeline, plain privacy note.
4. Same content on phone and desktop; only the layout changes.
5. Every screen loads without a router transition between fields — submit stays under 60 seconds.

## Color tokens

| Token | Hex | Use |
| --- | --- | --- |
| `navy-900` | `#0A1F44` | Headlines, wordmark, primary text, CTA label |
| `navy-700` | `#123567` | Admin header, secondary surfaces |
| `orange-500` | `#F97316` | Primary button, active chip, focus ring |
| `orange-50` | `#FFF7ED` | Receipt background, trust panel tint |
| `neutral` | `#FFFFFF` / `#F6F8FA` / `#E5E7EB` / `#6B7280` | Cards, page, borders, muted text |
| `success` / `error` | `#16A34A` / `#DC2626` | Status and inline validation only |

Contrast rule: CTA uses navy text on orange (AA for large/button text); white text on navy for headers. Verify any new pair before use.

## Typography

- Font: system UI stack (no web-font request on the submit path).
- Display: 32/40 mobile, 48/56 desktop, weight 800, navy, letter-spacing tight.
- Body: 16/24, color navy-900 at 80% or muted grey.
- Button: 16/24 semibold. Small label: 12/16 uppercase orange eyebrow.

## Layout

**Phone (single column, max 480 px, 16 px gutters)**
- Header: shield wordmark + "Lapor pelanggaran lalu lintas" big title + subtitle "Selesai dalam ± 1 menit, tanpa daftar akun".
- Stack: category chips → photo → pin → collapsed detail.
- Primary button pinned to the bottom of the viewport so it stays reachable while the map is in view.

**Desktop (≥ 1024 px, max 1120 px)**
- Two columns: form on the left (max 560 px), sticky trust panel on the right (3 bullets: "Tanpa akun", "Foto terlindungi", "Status bisa dicek").
- Admin queue uses the full width with a table; status and duplicate controls stay visible without horizontal scroll.

## Screens

**1. `/` — landing and info**
```
[emblem] Sigap Surabaya
───────────────────────────────
scenery hero + navy overlay
"Lihat pelanggaran? Lapor dalam satu menit."
[        Mulai lapor        ]  ← orange, navy label
───────────────────────────────
4 steps: pilih jenis → foto bukti → pin lokasi → kirim + simpan kode
3 cards: tanpa akun · foto terlindungi · status bisa dicek
FAQ (<details>): 5 pertanyaan
footer: laporan warga, bukan situs resmi pemerintah
```

**2. `/lapor` — submit**
```
← Beranda
Jenis pelanggaran *
[Parkir liar] [Lampu merah]          Tanpa daftar akun
[Helm] [Ngebut] [Bonceng >1]         ─────────────────────────────
[Sabuk] [Lainnya]                    Foto hanya untuk penindakan
Foto bukti *  [Ambil foto]           Kode laporan diberikan setelah kirim
[ peta + pin, "Geser pin jika perlu" ]
▸ Tambah detail (opsional)
───────────────────────────────
[        Kirim laporan        ]  ← orange, navy label
```

**3. `/lapor/[id]` — receipt and status**
- Orange-tinted card with big tracking ID, **Salin** button, and "Simpan kode ini untuk cek status".
- Status timeline: `Baru → Terverifikasi → Diteruskan → Selesai`, or `Ditolak` as a side exit.
- Evidence thumbnail, category, location text, server timestamp.

**4. `/admin` — review queue**
- Login: one password field, navy card on neutral background.
- Table: waktu, kategori, lokasi, foto, status, aksi. Status buttons and "Tandai duplikat" are text buttons with orange hover.

## Components

| Component | Rule |
| --- | --- |
| `CategoryChip` | ≥ 48 px tall, navy border, orange fill when selected |
| `PhotoCapture` | `capture="environment"`, preview + "Ganti foto", inline file error |
| `LocationPin` | Leaflet, auto GPS, draggable, Surabaya fallback center |
| `DetailDisclosure` | Collapsed by default; only plate and notes inside |
| `PrimaryButton` | Orange, navy label, disabled until required fields exist |

## Trust and accessibility

- Wordmark: the user-supplied Traffic Alert Emblem + "Sigap Surabaya" in navy. No government crest or official claim; footer states this is a citizen report site.
- Privacy microcopy sits next to the camera control, not in a separate page.
- 48 px minimum tap targets; 3 px orange focus ring; inline errors near the field.
- Loading label: "Mengirim…"; success navigates straight to the receipt.
- All copy in Indonesian. Respect reduced-motion; no modal dialogs on the submit path.

## Deferred

Dark mode, illustrations, entrance animations, custom web fonts.
