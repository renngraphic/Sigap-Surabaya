import Image from "next/image";
import Link from "next/link";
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
    <div className="flex-1 bg-white text-navy">
      <main className="mx-auto flex w-full max-w-[480px] flex-col px-4 py-12">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center py-2 text-sm font-semibold text-navy/70 transition-colors hover:text-blue"
        >
          ← Beranda
        </Link>
        <p className="mt-4 text-[13px] font-semibold text-blue">Sigap Surabaya</p>
        {!report ? (
          <h1 className="mt-4 text-balance text-3xl font-extrabold tracking-[-0.035em] text-navy">
            Laporan tidak ditemukan.
          </h1>
        ) : (
          <>
            <h1 className="mt-4 text-balance text-4xl font-extrabold tracking-[-0.04em] text-navy">
              Laporan diterima.
            </h1>
            <p className="mt-2 text-sm leading-6 text-navy/70">Simpan kode ini untuk cek status.</p>

            <div className="mt-6 rounded-3xl border border-line bg-neutral p-6">
              <p className="text-sm font-semibold text-navy/70">Kode laporan</p>
              <div className="mt-1 flex items-center justify-between gap-4">
                <p className="text-2xl font-extrabold tracking-[0.04em] text-navy">
                  {report.trackingCode}
                </p>
                <CopyButton code={report.trackingCode} />
              </div>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-sm font-semibold text-navy">Foto bukti</p>
              <Image
                src={`/api/reports/${report.trackingCode}/photo`}
                alt="Foto bukti pelanggaran"
                width={480}
                height={320}
                unoptimized
                className="w-full rounded-2xl border border-line object-cover"
              />
            </div>

            <div className="mt-6">
              <p className="mb-2 text-sm font-semibold text-navy">Status laporan</p>
              <ol className="space-y-2">
                {STATUSES.map((status, index) => {
                  const reached = !rejected && index <= currentIndex;
                  const active = report.status === status;
                  const rejectedStep = rejected && status === "DITOLAK";

                  return (
                    <li
                      key={status}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm ${
                        rejectedStep
                          ? "bg-red-50 text-red-700"
                          : active
                            ? "bg-blue-soft text-navy"
                            : "text-navy/70"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          reached || rejectedStep ? "bg-blue text-white" : "bg-neutral text-navy/70"
                        }`}
                      >
                        {reached || rejectedStep ? "✓" : index + 1}
                      </span>
                      <span className="font-semibold">{STATUS_LABELS[status]}</span>
                      {active && <span className="ml-auto text-xs font-bold text-blue">Saat ini</span>}
                    </li>
                  );
                })}
              </ol>
            </div>

            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-navy/70">Jenis</dt>
                <dd className="text-right font-semibold text-navy">
                  {CATEGORIES.find((item) => item.key === report.category)?.label ?? report.category}
                </dd>
              </div>
              {report.categoryOther && (
                <div className="flex justify-between gap-4">
                  <dt className="text-navy/70">Keterangan</dt>
                  <dd className="text-right font-semibold text-navy">{report.categoryOther}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-navy/70">Waktu</dt>
                <dd className="text-right font-semibold text-navy">
                  {report.createdAt.toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-navy/70">Lokasi</dt>
                <dd className="text-right font-semibold text-navy">
                  {report.lat.toFixed(5)}, {report.lng.toFixed(5)}
                </dd>
              </div>
              {report.plate && (
                <div className="flex justify-between gap-4">
                  <dt className="text-navy/70">Plat</dt>
                  <dd className="text-right font-semibold text-navy">{report.plate}</dd>
                </div>
              )}
              {report.notes && (
                <div className="flex justify-between gap-4">
                  <dt className="text-navy/70">Catatan</dt>
                  <dd className="text-right font-semibold text-navy">{report.notes}</dd>
                </div>
              )}
            </dl>
          </>
        )}
      </main>
    </div>
  );
}
