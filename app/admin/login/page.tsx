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
      <div className="w-full max-w-sm rounded-3xl border border-line bg-white p-8 shadow-[0_24px_60px_-36px_rgba(10,31,68,0.35)]">
        <p className="text-[13px] font-semibold text-blue">Sigap Surabaya</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-[-0.035em] text-navy">Masuk Admin</h1>
        <form onSubmit={submit} method="post" action="/api/admin/login" className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm font-semibold text-navy">
            Kata sandi
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="min-h-12 rounded-xl border border-line bg-white px-4 py-3 text-base outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
            />
          </label>
          {error && (
            <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="min-h-12 rounded-full bg-orange px-6 text-base font-bold text-navy transition-[filter] hover:brightness-95 disabled:opacity-40"
          >
            {busy ? "Memeriksa…" : "Masuk"}
          </button>
        </form>
      </div>
    </main>
  );
}
