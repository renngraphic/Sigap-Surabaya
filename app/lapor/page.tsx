"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ViolationIcon } from "@/components/violation-icon";
import type { Map as LeafletMap, Marker as LeafletMarker } from "leaflet";
import {
  ALLOWED_MIME,
  CATEGORIES,
  MAX_PHOTO_BYTES,
  SURABAYA_BBOX,
} from "@/lib/validation";

const DEFAULT_CENTER: [number, number] = [-7.2575, 112.7521];
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // Vercel rejects bodies above 4.5 MB
const MAX_EDGE = 1600;

async function shrinkPhoto(file: File): Promise<File> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas tidak tersedia.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.8),
  );
  if (!blob) throw new Error("Gagal mengecilkan foto.");
  return new File([blob], "bukti.jpg", { type: "image/jpeg" });
}

export default function LaporPage() {
  const [category, setCategory] = useState("");
  const [categoryOther, setCategoryOther] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [position, setPosition] = useState({ lat: DEFAULT_CENTER[0], lng: DEFAULT_CENTER[1] });
  const [mapReady, setMapReady] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [plate, setPlate] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const mapElement = useRef<HTMLDivElement>(null);
  const leafletRef = useRef<{ map: LeafletMap; marker: LeafletMarker } | null>(null);

  useEffect(() => {
    let cancelled = false;
    let createdMap: LeafletMap | null = null;

    async function setupMap() {
      const L = await import("leaflet");
      if (cancelled || !mapElement.current || leafletRef.current) return;

      const map = L.map(mapElement.current, { center: DEFAULT_CENTER, zoom: 13 });
      createdMap = map;
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
      }).addTo(map);

      const marker = L.marker(DEFAULT_CENTER, { draggable: true }).addTo(map);
      const updatePin = (lat: number, lng: number) => {
        setPosition({ lat, lng });
        marker.setLatLng([lat, lng]);
      };
      marker.on("dragend", () => {
        const point = marker.getLatLng();
        updatePin(point.lat, point.lng);
      });
      map.on("click", (event) => updatePin(event.latlng.lat, event.latlng.lng));
      leafletRef.current = { map, marker };
      setMapReady(true);

      navigator.geolocation?.getCurrentPosition(
        ({ coords }) => {
          if (
            coords.latitude >= SURABAYA_BBOX.minLat &&
            coords.latitude <= SURABAYA_BBOX.maxLat &&
            coords.longitude >= SURABAYA_BBOX.minLng &&
            coords.longitude <= SURABAYA_BBOX.maxLng
          ) {
            updatePin(coords.latitude, coords.longitude);
            map.setView([coords.latitude, coords.longitude], 16);
          }
        },
        () => {},
        { timeout: 5000 },
      );
    }

    void setupMap();
    return () => {
      cancelled = true;
      if (createdMap) createdMap.remove();
      leafletRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!photo) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(photo);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [photo]);

  async function choosePhoto(file: File | undefined) {
    if (!file) return;
    if (!ALLOWED_MIME.has(file.type) || file.size > MAX_PHOTO_BYTES) {
      setError("Foto harus JPG, PNG, atau WEBP dan maksimal 10 MB.");
      return;
    }
    try {
      const shrunk = await shrinkPhoto(file);
      if (shrunk.size > MAX_UPLOAD_BYTES) {
        setError("Foto terlalu besar. Pilih foto lain.");
        return;
      }
      setPhoto(shrunk);
      setError("");
    } catch {
      setError("Foto tidak dapat dibaca. Pilih JPG, PNG, atau WEBP lain.");
    }
  }

  const otherMissing = category === "LAINNYA" && !categoryOther.trim();
  const canSubmit = Boolean(photo) && Boolean(category) && !otherMissing && mapReady && !submitting;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!photo || !category || !mapReady) {
      setError("Foto, jenis, dan lokasi wajib diisi.");
      return;
    }

    setSubmitting(true);
    setError("");
    const body = new FormData();
    body.set("photo", photo);
    body.set("category", category);
    body.set("categoryOther", categoryOther);
    body.set("lat", String(position.lat));
    body.set("lng", String(position.lng));
    body.set("plate", plate);
    body.set("notes", notes);
    body.set("website", "");

    try {
      const response = await fetch("/api/reports", { method: "POST", body });
      const result = (await response.json()) as { trackingCode?: string; error?: string };
      if (!response.ok || !result.trackingCode) {
        setError(result.error ?? "Gagal mengirim laporan. Coba lagi.");
        return;
      }
      window.location.assign(`/lapor/${result.trackingCode}`);
    } catch {
      setError("Tidak dapat terhubung. Coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex-1 bg-navy text-white">
      <main className="mx-auto flex w-full max-w-[480px] flex-col px-4 pb-4 pt-8 lg:max-w-[1120px] lg:flex-row lg:gap-12 lg:px-8">
      <form onSubmit={submit} className="flex w-full flex-col gap-6 lg:max-w-[560px]">
        <header>
          <Link href="/" className="inline-block min-h-11 py-2 text-sm font-semibold text-white/70 hover:text-orange">
            ← Beranda
          </Link>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-0.5">
              <Image src="/emblem.png" alt="Lambang Sigap Surabaya" width={32} height={32} className="h-full w-full" />
            </span>
            <p className="text-xs font-bold uppercase tracking-widest text-orange">Sigap Surabaya</p>
          </div>
          <h1 className="mt-2 text-balance text-4xl font-extrabold leading-tight tracking-tight text-white lg:text-5xl">
            Lapor Pelanggaran Lalu Lintas
          </h1>
          <p className="mt-2 text-base text-white/70">Selesai dalam ± 1 menit, tanpa daftar akun.</p>
        </header>

        <div>
          <p className="mb-3 text-sm font-semibold text-white">Jenis pelanggaran *</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CATEGORIES.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setCategory(item.key)}
                className={`flex min-h-12 items-center gap-2 rounded-xl border-2 px-3 py-3 text-left text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-orange ${
                  category === item.key
                    ? "border-orange bg-orange text-navy shadow-lg shadow-orange/20"
                    : "border-white/20 bg-navy-700 text-white hover:border-orange/70"
                }`}
              >
                <ViolationIcon category={item.key} className="h-5 w-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          {category === "LAINNYA" && (
            <input
              aria-label="Jenis pelanggaran lainnya"
              value={categoryOther}
              onChange={(event) => setCategoryOther(event.target.value)}
              maxLength={120}
              placeholder="Tulis jenis pelanggaran"
              className="mt-3 w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-base text-navy outline-none focus:border-orange focus:ring-2 focus:ring-orange/30"
            />
          )}
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-white">Foto bukti *</p>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex min-h-14 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-white/30 bg-navy-700 px-3 py-3 text-center text-sm font-semibold text-white transition-colors hover:border-orange/70 focus-within:border-orange focus-within:ring-2 focus-within:ring-orange">
              Ambil foto
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                capture="environment"
                onChange={(event) => choosePhoto(event.target.files?.[0])}
                className="sr-only"
              />
            </label>
            <label className="flex min-h-14 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-white/30 bg-navy-700 px-3 py-3 text-center text-sm font-semibold text-white transition-colors hover:border-orange/70 focus-within:border-orange focus-within:ring-2 focus-within:ring-orange">
              Pilih dari galeri
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => choosePhoto(event.target.files?.[0])}
                className="sr-only"
              />
            </label>
          </div>
          {preview && (
            <div className="mt-3 flex items-center gap-3">
              <Image src={preview} alt="Pratinjau foto bukti" width={72} height={72} unoptimized className="h-18 w-18 rounded-lg object-cover" />
              <span className="text-sm text-white/70">{photo?.name}</span>
            </div>
          )}
          <p className="mt-2 text-xs text-white/60">Boleh ambil baru atau pakai foto dari galeri. Foto hanya untuk penindakan.</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold text-white">Lokasi *</p>
          <div ref={mapElement} className="h-64 w-full rounded-xl border border-white/20" />
          <p className="mt-2 text-xs text-white/60">Geser pin atau ketuk peta jika lokasi kurang tepat.</p>
          <p className="mt-1 text-xs text-white/60">
            {position.lat.toFixed(5)}, {position.lng.toFixed(5)}
          </p>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setDetailsOpen((open) => !open)}
            className="min-h-12 text-left text-sm font-semibold text-white underline decoration-orange decoration-2 underline-offset-4"
          >
            {detailsOpen ? "▾ Sembunyikan detail" : "▸ Tambah detail (opsional)"}
          </button>
          {detailsOpen && (
            <div className="mt-3 flex flex-col gap-3">
              <input
                aria-label="Plat nomor"
                value={plate}
                onChange={(event) => setPlate(event.target.value)}
                maxLength={20}
                placeholder="Plat nomor"
                className="w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-base outline-none focus:border-orange focus:ring-2 focus:ring-orange/30"
              />
              <textarea
                aria-label="Catatan"
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                maxLength={500}
                rows={3}
                placeholder="Catatan singkat"
                className="w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-base outline-none focus:border-orange focus:ring-2 focus:ring-orange/30"
              />
            </div>
          )}
        </div>

        <input type="text" name="website" tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />

        {error && <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <div className="sticky bottom-0 -mx-4 bg-navy px-4 py-3 lg:mx-0 lg:px-0">
          <button
            type="submit"
            disabled={!canSubmit}
            className="min-h-14 w-full rounded-xl bg-orange px-6 py-4 text-base font-bold text-navy shadow-lg shadow-orange/30 transition hover:-translate-y-0.5 hover:shadow-orange/50 motion-reduce:transform-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
          >
            {submitting ? "Mengirim…" : "Kirim laporan"}
          </button>
          {!canSubmit && !submitting && (
            <p className="mt-2 text-center text-xs text-white/60">Foto, jenis, dan lokasi wajib diisi.</p>
          )}
        </div>
      </form>

      <aside className="mt-10 hidden w-full max-w-[360px] flex-col gap-4 self-start rounded-2xl border border-white/10 border-t-4 border-t-orange bg-navy-700 p-6 lg:flex">
        <h2 className="text-xl font-bold text-white">Laporan Anda aman</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-white/80">
          <li>Tanpa daftar akun.</li>
          <li>Foto terlindungi.</li>
          <li>Status bisa dicek dengan kode laporan.</li>
        </ul>
      </aside>
      </main>
    </div>
  );
}
