import Image from "next/image";
import { prisma } from "@/lib/db";
import { CATEGORIES, STATUSES } from "@/lib/validation";
import CopyButton from "./copy-button";

export const instant = false;

const STATUS_LABELS: Record<string, string> = {
  BARU: "Baru",
  TERVERIFIKASI: "Terverifikasi",
  DITERUSKAN: "Diteruskan",
  SELESAI: "Selesai",
  DITOLAK: "Ditolak",
};

export default async function LaporanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const report = await prisma.report.findUnique({ where: { trackingCode: id } });
  const currentIndex = report ? STATUSES.indexOf(report.status as (typeof STATUSES)[number]) : -1;
  const rejected = report?.status === "DITOLAK";

  return (
    <div className="flex-1 bg-navy text-white">
      <main className="mx-auto flex w-full max-w-[480px] flex-col px-4 py-10">
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white p-0.5">
          <Image src="/emblem.png" alt="Lambang Sigap Surabaya" width={32} height={32} className="h-full w-full" />
        </span>
        <p className="text-xs font-bold uppercase tracking-widest text-orange">Sigap Surabaya</p>
      </div>
      {!report ? (
        <h1 className="mt-4 text-3xl font-extrabold text-white">Laporan tidak ditemukan.</h1>
      ) : (
        <>
          <h1 className="mt-4 text-balance text-3xl font-extrabold text-white">Laporan diterima.</h1>
          <p className="mt-2 text-sm text-white/70">Simpan kode ini untuk cek status.</p>

          <div className="mt-6 rounded-2xl border border-orange/40 bg-navy-700 p-6 shadow-lg shadow-orange/10">
            <p className="text-sm font-semibold text-white/70">Kode laporan</p>
            <div className="mt-1 flex items-center justify-between gap-4">
              <p className="text-2xl font-extrabold tracking-wide text-orange">{report.trackingCode}</p>
              <CopyButton code={report.trackingCode} />
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-white">Foto bukti</p>
            <Image
              src={`/api/reports/${report.trackingCode}/photo`}
              alt="Foto bukti pelanggaran"
              width={480}
              height={320}
              unoptimized
              className="w-full rounded-xl border border-white/10 object-cover"
            />
          </div>

          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-white">Status laporan</p>
            <ol className="space-y-2">
              {STATUSES.map((status, index) => {
                const reached = !rejected && index <= currentIndex;
                const active = report.status === status;
                const rejectedStep = rejected && status === "DITOLAK";

                return (
                  <li
                    key={status}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                      rejectedStep ? "bg-red-950 text-red-200" : active ? "bg-navy-700 text-white" : "text-white/60"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        reached || rejectedStep ? "bg-orange text-navy" : "bg-white/10 text-white"
                      }`}
                    >
                      {reached || rejectedStep ? "✓" : index + 1}
                    </span>
                    <span className="font-semibold">{STATUS_LABELS[status]}</span>
                    {active && <span className="ml-auto text-xs font-bold">Saat ini</span>}
                  </li>
                );
              })}
            </ol>
          </div>

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Jenis</dt>
              <dd className="text-right font-semibold text-white">
                {CATEGORIES.find((item) => item.key === report.category)?.label ?? report.category}
              </dd>
            </div>
            {report.categoryOther && (
              <div className="flex justify-between gap-4">
                <dt className="text-white/60">Keterangan</dt>
                <dd className="text-right font-semibold text-white">{report.categoryOther}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Waktu</dt>
              <dd className="text-right font-semibold text-white">
                {report.createdAt.toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-white/60">Lokasi</dt>
              <dd className="text-right font-semibold text-white">
                {report.lat.toFixed(5)}, {report.lng.toFixed(5)}
              </dd>
            </div>
            {report.plate && (
              <div className="flex justify-between gap-4">
                <dt className="text-white/60">Plat</dt>
                <dd className="text-right font-semibold text-white">{report.plate}</dd>
              </div>
            )}
            {report.notes && (
              <div className="flex justify-between gap-4">
                <dt className="text-white/60">Catatan</dt>
                <dd className="text-right font-semibold text-white">{report.notes}</dd>
              </div>
            )}
          </dl>
        </>
      )}
      </main>
    </div>
  );
}
