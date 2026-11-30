import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, signAdminToken } from "@/lib/auth";

export async function POST(request: Request) {
  const expected = process.env.SIGAP_ADMIN_PASSWORD;
  if (!expected) {
    return Response.json({ error: "Admin belum dikonfigurasi." }, { status: 500 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "Data login tidak valid." }, { status: 400 });
  }

  const password = Buffer.from(String(formData.get("password") ?? ""));
  const saved = Buffer.from(expected);
  if (password.length !== saved.length || !timingSafeEqual(password, saved)) {
    return Response.json({ error: "Kata sandi salah." }, { status: 401 });
  }

  const store = await cookies();
  store.set(ADMIN_COOKIE, signAdminToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
  });

  if ((request.headers.get("accept") ?? "").includes("text/html")) {
    return new Response(null, { status: 303, headers: { Location: "/admin" } });
  }
  return Response.json({ ok: true });
}
