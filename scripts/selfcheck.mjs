import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PrismaClient } from "@prisma/client";
import { removePhoto } from "../lib/storage.ts";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFAAH/q842iQAAAABJRU5ErkJggg==",
  "base64",
);

function check(label, condition) {
  assert.ok(condition, label);
  console.log(`ok - ${label}`);
}

const prisma = new PrismaClient();
let trackingCode = "";

try {
  const [db] = await prisma.$queryRaw`
    SELECT version() AS version
  `;
  check("Neon Postgres reachable", db.version.includes("PostgreSQL"));
  console.log(`     ${db.version}`);

  const body = new FormData();
  body.set("photo", new Blob([png], { type: "image/png" }), "selfcheck.png");
  body.set("category", "HELM");
  body.set("lat", "-7.26");
  body.set("lng", "112.75");
  body.set("website", "");

  const ip = `10.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
  const created = await fetch(`${base}/api/reports`, {
    method: "POST",
    body,
    headers: { "x-forwarded-for": ip },
  });
  const createdResult = await created.json();
  check("submit returns 201", created.status === 201);
  trackingCode = createdResult.trackingCode ?? "";
  check("tracking code format", /^SS-\d{8}-[A-Z0-9]{6}$/.test(trackingCode));

  const row = await prisma.report.findUnique({ where: { trackingCode } });
  check(
    "row saved in Neon",
    row?.category === "HELM" && row.lat === -7.26 && row.lng === 112.75 && Boolean(row.photoKey),
  );

  const receipt = await fetch(`${base}/lapor/${trackingCode}`);
  const html = await receipt.text();
  check("receipt returns 200", receipt.status === 200);
  check("receipt shows tracking code", html.includes(trackingCode));
  check("receipt links to photo route", html.includes(`/api/reports/${trackingCode}/photo`));
  check("receipt shows status timeline", html.includes("Status laporan"));

  const photo = await fetch(`${base}/api/reports/${trackingCode}/photo`);
  const bytes = new Uint8Array(await photo.arrayBuffer());
  check("photo returns 200", photo.status === 200);
  check("photo is image/png", (photo.headers.get("content-type") ?? "").includes("image/png"));
  check(
    "photo has PNG signature",
    bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47,
  );

  const missing = await fetch(`${base}/api/reports/SS-19990101-AAAAAA/photo`);
  check("unknown photo returns 404", missing.status === 404);

  const password = readFileSync(".env.local", "utf8").match(
    /^SIGAP_ADMIN_PASSWORD="?([^"\r\n]+)"?/m,
  )?.[1];
  const loginForm = new FormData();
  loginForm.set("password", password ?? "");
  const login = await fetch(`${base}/api/admin/login`, {
    method: "POST",
    body: loginForm,
    headers: { Accept: "text/html" },
    redirect: "manual",
  });
  const cookie = login.headers.get("set-cookie")?.split(";")[0] ?? "";
  check("form login redirects to queue", login.status === 303 && login.headers.get("location") === "/admin");
  check("form login sets admin cookie", cookie.includes("sigap_admin="));
  const queue = await fetch(`${base}/admin`, { headers: { cookie } });
  check("admin queue reachable", (await queue.text()).includes("Antrian Laporan"));

  const forbiddenDelete = await fetch(`${base}/api/admin/reports/${trackingCode}`, {
    method: "DELETE",
  });
  check("delete requires admin", forbiddenDelete.status === 401);

  const deleted = await fetch(`${base}/api/admin/reports/${trackingCode}`, {
    method: "DELETE",
    headers: { cookie },
  });
  check("admin delete returns 200", deleted.status === 200);
  const afterDelete = await prisma.report.findUnique({ where: { trackingCode } });
  check("deleted row is gone", afterDelete === null);
  const deletedPhoto = await fetch(`${base}/api/reports/${trackingCode}/photo`);
  check("deleted photo returns 404", deletedPhoto.status === 404);

  console.log("SELF-CHECK PASSED");
} finally {
  if (trackingCode) {
    const report = await prisma.report.findUnique({ where: { trackingCode } });
    if (report) await removePhoto(report.photoKey);
    await prisma.report.deleteMany({ where: { trackingCode } });
  }
  await prisma.$disconnect();
}
