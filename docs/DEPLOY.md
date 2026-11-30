# Neon setup and deployment

The app uses Neon Lakebase Postgres for all report rows. Photos stay on disk locally (`storage/evidence/`) or in the private Neon Object Storage bucket `sigap-bukti` when the four `AWS_*` vars are set. Photo reads always go through the ID-checked route.

## 1. Neon (~5 min)

`neon init` linked this folder to org `org-young-flower-58593635`, project `royal-frog-93564776`, branch `production`. `neon deploy` pulled the branch env into `.env`:

- `DATABASE_URL` — pooled, used by the app
- `DATABASE_URL_UNPOOLED` — direct, used by Prisma schema changes
- `NEON_BRANCH`, `NEON_BRANCH_ID`, `NEON_FUNCTION_HOST_SUFFIX` — branch metadata

Create the table once with the direct connection: `npm run db:push`.

On this machine a global `DATABASE_URL` points at a local Postgres and overrides `.env`. Prefix commands with the pooled value from `.env`, or unset the global variable, when running the app outside this folder's scripts.

## 2. Object Storage (~2 min)

`neon.ts` declares `buckets: { "sigap-bukti": {} }`. Running `neon deploy` creates the private bucket on the production branch and injects four branch-scoped S3 values:

- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `AWS_ENDPOINT_URL_S3`
- `AWS_REGION`

The bucket name is fixed in `lib/storage.ts`. All four values are required; a partial config throws instead of silently falling back to disk. Keep them out of local env files if you want local disk mode — put them on the host instead.

## 3. Host environment (~5 min)

Set these on the host (for example Vercel Project Settings → Environment Variables):

| Name | Value |
| --- | --- |
| `DATABASE_URL` | Neon pooled connection string |
| `DATABASE_URL_UNPOOLED` | Neon direct connection string |
| `SIGAP_ADMIN_PASSWORD` | a real password, not `ganti-password-ini` |
| `SESSION_SECRET` | a long random string |
| `AWS_*` | the four Neon Object Storage values above |

Build Command: `npm run build`. Run `npm run db:push` once against the direct URL before first traffic.

## 4. Verify (~5 min)

1. `npm run build` passes.
2. Start the app and run `node scripts/selfcheck.mjs`: it prints the Neon Postgres version, creates a row, and verifies the receipt and photo route. With `AWS_*` set, the photo is written to and deleted from Neon Object Storage.
3. `neon bucket object list sigap-bukti` is empty after the self-check — no orphan photos.
4. `/admin` redirects anonymous visitors; login works.
5. `/storage/evidence/...` returns 404 — no public photo URL.

## Known limits

- The browser resizes evidence photos to 1600 px JPEG before upload; Vercel rejects request bodies above 4.5 MB.
- The per-IP cap is in memory; serverless instances do not share it.
- Object Storage is single-region with no CDN; reads come from `ap-southeast-1`.
- The tracking code is the only photo credential — treat receipt links as private.
- No notifications, public report map, or user accounts.
