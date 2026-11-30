import { prisma } from "@/lib/db";
import { generateTrackingCode } from "@/lib/tracking";
import { removePhoto, savePhoto } from "@/lib/storage";
import { validateReport } from "@/lib/validation";

const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 5;
const attempts = new Map<string, number[]>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_PER_IP) {
    return Response.json({ error: "Terlalu banyak laporan. Coba lagi nanti." }, { status: 429 });
  }
  recent.push(now);
  attempts.set(ip, recent);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: "Data laporan tidak valid." }, { status: 400 });
  }

  const checked = validateReport(formData);
  if (!checked.ok) {
    return Response.json({ error: checked.error }, { status: 400 });
  }

  const { category, categoryOther, plate, notes, lat, lng, photo } = checked.value;
  const trackingCode = generateTrackingCode();
  let photoKey: string | null = null;

  try {
    photoKey = await savePhoto(trackingCode, photo);
    await prisma.report.create({
      data: {
        trackingCode,
        category,
        categoryOther: categoryOther || null,
        plate: plate || null,
        notes: notes || null,
        lat,
        lng,
        photoKey,
      },
    });
    return Response.json({ trackingCode }, { status: 201 });
  } catch {
    if (photoKey) await removePhoto(photoKey);
    return Response.json({ error: "Gagal menyimpan laporan. Coba lagi." }, { status: 500 });
  }
}
