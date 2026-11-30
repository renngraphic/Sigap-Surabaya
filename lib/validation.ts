export const CATEGORIES = [
  {
    key: "LAMPU_MERAH",
    label: "Melanggar lampu merah",
    description: "Melaju atau tidak berhenti saat lampu lalu lintas merah.",
  },
  {
    key: "PARKIR_LIAR",
    label: "Parkir liar",
    description: "Berhenti atau parkir di tempat yang dilarang, seperti trotoar atau bahu jalan.",
  },
  {
    key: "PUTAR_BALIK",
    label: "Putar balik ilegal",
    description: "Putar balik di titik yang dilarang atau mengabaikan rambu putar balik.",
  },
  {
    key: "LAWAN_ARAH",
    label: "Lawan arah",
    description: "Bergerak berlawanan dengan arah lalu lintas yang ditentukan.",
  },
  {
    key: "HELM",
    label: "Tidak pakai helm",
    description: "Pengendara sepeda motor tidak memakai helm sesuai ketentuan.",
  },
  {
    key: "BALAP_LIAR",
    label: "Balap liar",
    description: "Balapan atau adegan kecepatan tinggi di jalan umum.",
  },
  {
    key: "LAINNYA",
    label: "Lainnya",
    description: "Pelanggaran lain di luar daftar; tuliskan sendiri di formulir.",
  },
] as const;

export const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
export const MAX_PHOTO_BYTES = 10 * 1024 * 1024;

export const SURABAYA_BBOX = {
  minLat: -7.45,
  maxLat: -7.15,
  minLng: 112.65,
  maxLng: 112.9,
};

export const STATUSES = [
  "BARU",
  "TERVERIFIKASI",
  "DITERUSKAN",
  "SELESAI",
  "DITOLAK",
] as const;

export type ValidReport = {
  category: string;
  categoryOther: string;
  plate: string;
  notes: string;
  lat: number;
  lng: number;
  photo: File;
};

type ValidationResult =
  | { ok: true; value: ValidReport }
  | { ok: false; error: string };

export function validateReport(formData: FormData): ValidationResult {
  if (String(formData.get("website") ?? "")) {
    return { ok: false, error: "Laporan ditolak." };
  }

  const category = String(formData.get("category") ?? "");
  if (!CATEGORIES.some((item) => item.key === category)) {
    return { ok: false, error: "Pilih jenis pelanggaran." };
  }

  const categoryOther = String(formData.get("categoryOther") ?? "").trim();
  if (category === "LAINNYA" && !categoryOther) {
    return { ok: false, error: "Isi jenis pelanggaran lainnya." };
  }
  if (categoryOther.length > 120) {
    return { ok: false, error: "Jenis pelanggaran terlalu panjang." };
  }

  const lat = Number(formData.get("lat"));
  const lng = Number(formData.get("lng"));
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return { ok: false, error: "Lokasi tidak valid." };
  }
  if (
    lat < SURABAYA_BBOX.minLat ||
    lat > SURABAYA_BBOX.maxLat ||
    lng < SURABAYA_BBOX.minLng ||
    lng > SURABAYA_BBOX.maxLng
  ) {
    return { ok: false, error: "Lokasi harus berada di Surabaya." };
  }

  const photo = formData.get("photo");
  if (!(photo instanceof File)) {
    return { ok: false, error: "Foto bukti wajib diunggah." };
  }
  if (!ALLOWED_MIME.has(photo.type)) {
    return { ok: false, error: "Foto harus JPG, PNG, atau WEBP." };
  }
  if (photo.size === 0 || photo.size > MAX_PHOTO_BYTES) {
    return { ok: false, error: "Ukuran foto harus antara 1 byte dan 10 MB." };
  }

  const plate = String(formData.get("plate") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();
  if (plate.length > 20 || notes.length > 500) {
    return { ok: false, error: "Detail terlalu panjang." };
  }

  return {
    ok: true,
    value: { category, categoryOther, plate, notes, lat, lng, photo },
  };
}
