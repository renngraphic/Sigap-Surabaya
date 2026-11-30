"use client";

import { useState, type FormEvent } from "react";

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", { method: "POST", body: formData });
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        setError(result.error ?? "Login gagal.");
        return;
      }
      window.location.assign("/admin");
    } catch {
      setError("Tidak dapat terhubung. Coba lagi.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-widest text-orange">Sigap Surabaya</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy">Masuk Admin</h1>
        <form onSubmit={submit} method="post" action="/api/admin/login" className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm font-semibold text-navy">
            Kata sandi
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="min-h-12 rounded-xl border border-navy/20 px-4 py-3 text-base outline-none focus:border-orange focus:ring-2 focus:ring-orange/30"
            />
          </label>
          {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="min-h-12 rounded-xl bg-orange px-6 py-3 text-base font-bold text-navy disabled:opacity-40"
          >
            {busy ? "Memeriksa…" : "Masuk"}
          </button>
        </form>
      </div>
    </main>
  );
}
