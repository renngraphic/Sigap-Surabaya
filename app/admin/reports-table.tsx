"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { STATUSES } from "@/lib/validation";

export type AdminRow = {
  id: string;
  category: string;
  lat: number;
  lng: number;
  status: string;
  duplicateOfId: string | null;
  photoKey: string;
  createdAt: string;
};

type Patch = { status?: string; duplicateOfId?: string | null };

export default function ReportsTable({ rows }: { rows: AdminRow[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function mutate(id: string, init: RequestInit, fallback: string) {
    setBusy(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/reports/${id}`, init);
      if (!response.ok) {
        const result = (await response.json()) as { error?: string };
        setError(result.error ?? fallback);
      } else {
        router.refresh();
      }
    } catch {
      setError("Tidak dapat terhubung. Coba lagi.");
    } finally {
      setBusy("");
    }
  }

  async function patch(id: string, payload: Patch) {
    await mutate(
      id,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      "Gagal memperbarui laporan.",
    );
  }

  async function remove(id: string) {
    if (!window.confirm(`Hapus laporan ${id}? Foto bukti ikut terhapus dan tidak bisa dikembalikan.`)) {
      return;
    }
    await mutate(id, { method: "DELETE" }, "Gagal menghapus laporan.");
  }

  if (rows.length === 0) {
    return (
      <p className="mt-6 rounded-xl border border-line bg-white p-6 text-sm text-navy/70">
        Belum ada laporan.
      </p>
    );
  }

  return (
    <>
      {error && (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      )}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-line text-xs font-semibold text-navy/70">
            <tr>
              <th className="p-3">Waktu</th>
              <th className="p-3">Jenis</th>
              <th className="p-3">Lokasi</th>
              <th className="p-3">Foto</th>
              <th className="p-3">Status</th>
              <th className="p-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-line/70 last:border-0">
                <td className="p-3 text-navy/70">
                  {new Date(row.createdAt).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })}
                </td>
                <td className="p-3 font-semibold text-navy">{row.category}</td>
                <td className="p-3 text-navy/70">
                  {row.lat.toFixed(4)}, {row.lng.toFixed(4)}
                </td>
                <td className="p-3">
                  <Image
                    src={`/api/reports/${row.id}/photo`}
                    alt={`Foto ${row.id}`}
                    width={64}
                    height={48}
                    unoptimized
                    className="h-12 w-16 rounded-md border border-line object-cover"
                  />
                </td>
                <td className="p-3 font-semibold text-navy">{row.status}</td>
                <td className="p-3">
                  <RowActions row={row} busy={busy === row.id} onPatch={patch} onRemove={remove} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function RowActions({
  row,
  busy,
  onPatch,
  onRemove,
}: {
  row: AdminRow;
  busy: boolean;
  onPatch: (id: string, payload: Patch) => void;
  onRemove: (id: string) => void;
}) {
  const [duplicateCode, setDuplicateCode] = useState(row.duplicateOfId ?? "");

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1">
        {STATUSES.map((status) => (
          <button
            key={status}
            type="button"
            disabled={busy}
            onClick={() => onPatch(row.id, { status })}
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-40 ${
              row.status === status
                ? "border-blue bg-blue-soft text-navy"
                : "border-line text-navy hover:border-blue hover:text-blue"
            }`}
          >
            {status}
          </button>
        ))}
      </div>
      <div className="flex gap-1">
        <input
          aria-label={`Kode laporan asli untuk ${row.id}`}
          value={duplicateCode}
          onChange={(event) => setDuplicateCode(event.target.value)}
          placeholder="Kode laporan asli"
          className="w-40 rounded-lg border border-line px-2 py-1.5 text-xs outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => onPatch(row.id, { duplicateOfId: duplicateCode.trim() || null })}
          className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-blue hover:text-blue disabled:opacity-40"
        >
          Duplikat
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={() => onRemove(row.id)}
          className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 transition-colors hover:border-red-400 hover:bg-red-50 disabled:opacity-40"
        >
          Hapus
        </button>
      </div>
      {row.duplicateOfId && (
        <span className="text-xs font-semibold text-blue">Duplikat dari {row.duplicateOfId}</span>
      )}
    </div>
  );
}
