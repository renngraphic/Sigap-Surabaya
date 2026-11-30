import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { removePhoto } from "@/lib/storage";
import { STATUSES } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdmin())) {
    return Response.json({ error: "Tidak memiliki akses." }, { status: 401 });
  }

  const { id } = await params;
  const existing = await prisma.report.findUnique({ where: { trackingCode: id } });
  if (!existing) {
    return Response.json({ error: "Laporan tidak ditemukan." }, { status: 404 });
  }

  let body: { status?: unknown; duplicateOfId?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "Data tidak valid." }, { status: 400 });
  }

  const data: { status?: string; duplicateOfId?: string | null } = {};

  if (body.status !== undefined) {
    if (typeof body.status !== "string" || !STATUSES.includes(body.status as (typeof STATUSES)[number])) {
      return Response.json({ error: "Status tidak dikenal." }, { status: 400 });
    }
    data.status = body.status;
  }

  if (body.duplicateOfId !== undefined) {
    if (body.duplicateOfId !== null && typeof body.duplicateOfId !== "string") {
      return Response.json({ error: "Kode duplikat tidak valid." }, { status: 400 });
    }
    const target = typeof body.duplicateOfId === "string" ? body.duplicateOfId.trim() : "";
    if (target === id) {
      return Response.json({ error: "Laporan tidak bisa duplikat dirinya sendiri." }, { status: 400 });
    }
    if (target) {
      const original = await prisma.report.findUnique({ where: { trackingCode: target } });
      if (!original) {
        return Response.json({ error: "Kode laporan asli tidak ditemukan." }, { status: 404 });
      }
    }
    data.duplicateOfId = target || null;
  }

  await prisma.report.update({ where: { trackingCode: id }, data });
  return Response.json({ ok: true });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  if (!(await isAdmin())) {
    return Response.json({ error: "Tidak memiliki akses." }, { status: 401 });
  }

  const { id } = await params;
  const existing = await prisma.report.findUnique({ where: { trackingCode: id } });
  if (!existing) {
    return Response.json({ error: "Laporan tidak ditemukan." }, { status: 404 });
  }

  await prisma.$transaction([
    prisma.report.updateMany({ where: { duplicateOfId: id }, data: { duplicateOfId: null } }),
    prisma.report.delete({ where: { trackingCode: id } }),
  ]);
  await removePhoto(existing.photoKey);
  return Response.json({ ok: true });
}
