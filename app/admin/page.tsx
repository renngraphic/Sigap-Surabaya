import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { CATEGORIES } from "@/lib/validation";
import ReportsTable, { type AdminRow } from "./reports-table";

export const instant = false;

export default async function AdminPage() {
  await requireAdmin();

  const reports = await prisma.report.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
  const rows: AdminRow[] = reports.map((report) => ({
    id: report.trackingCode,
    category: CATEGORIES.find((item) => item.key === report.category)?.label ?? report.category,
    lat: report.lat,
    lng: report.lng,
    status: report.status,
    duplicateOfId: report.duplicateOfId,
    photoKey: report.photoKey,
    createdAt: report.createdAt.toISOString(),
  }));

  return (
    <main className="mx-auto w-full max-w-[1120px] flex-1 px-4 py-12 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center py-2 text-sm font-semibold text-navy/70 transition-colors hover:text-blue"
      >
        ← Beranda
      </Link>
      <p className="mt-4 text-[13px] font-semibold text-blue">Sigap Surabaya</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-[-0.035em] text-navy">Antrian Laporan</h1>
      <p className="mt-2 text-sm leading-6 text-navy/70">
        Tinjau laporan, ubah status, dan tandai duplikat.
      </p>
      <ReportsTable rows={rows} />
    </main>
  );
}
