# Glossary — Sigap Surabaya

Terms used across PRD, Rules, UI Design, and code.

## Domain terms

| Term | Meaning |
| --- | --- |
| **Laporan** | One traffic-violation report: photo, category, pin, server time, status. |
| **Pelapor** | Anonymous submitter. No account, no contact data in v1. |
| **Kategori** | One of 7 quick-pick violation types; `Lainnya` requires free text. |
| **Foto bukti** | Evidence image in `storage/evidence/`, referenced by `photoKey`. |
| **Pin lokasi** | GPS-derived map marker the Pelapor can drag before submitting. |
| **Tracking ID** | Server-generated `SS-YYYYMMDD-XXXXXX`; public read key for a laporan. |
| **Status** | `BARU`, `TERVERIFIKASI`, `DITERUSKAN`, `SELESAI`, or `DITOLAK`. |
| **Admin** | Reviewer with one env-based password; only role allowed to change status. |
| **Duplikat** | Report flagged by Admin via `duplicateOfId`; invisible to the Pelapor. |
| **ID-checked route** | `/api/reports/[id]/photo`, which streams a photo only after a valid tracking ID or admin session is checked. |

## Design terms

| Term | Meaning |
| --- | --- |
| **Navy** | `#0A1F44` primary color for headlines, wordmark, and CTA labels; signals trust. |
| **Orange** | `#F97316` accent reserved for the single primary action and active states. |
| **Wordmark** | Shield outline + "Sigap Surabaya" text used in the header, no crest or seal. |
| **Trust panel** | Desktop-only sticky card listing "Tanpa akun", "Foto terlindungi", "Status bisa dicek". |
| **Detail disclosure** | Collapsed "Tambah detail" area holding optional plate and notes, off by default. |
