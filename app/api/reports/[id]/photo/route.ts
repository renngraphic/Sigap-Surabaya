import path from "node:path";
import { prisma } from "@/lib/db";
import { MIME_BY_EXTENSION, readPhoto } from "@/lib/storage";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const report = await prisma.report.findUnique({ where: { trackingCode: id } });
  if (!report) return new Response("Laporan tidak ditemukan.", { status: 404 });

  const extension = path.extname(report.photoKey).slice(1).toLowerCase();
  const mime = MIME_BY_EXTENSION[extension];
  if (!mime || path.basename(report.photoKey) !== report.photoKey) {
    return new Response("Foto tidak ditemukan.", { status: 404 });
  }

  const bytes = await readPhoto(report.photoKey);
  if (!bytes) return new Response("Foto tidak ditemukan.", { status: 404 });

  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": mime, "Cache-Control": "no-store" },
  });
}
