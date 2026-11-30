import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ViolationIcon } from "@/components/violation-icon";
import { CATEGORIES } from "@/lib/validation";

const STEPS = [
  { title: "Pilih jenis pelanggaran", text: "Tujuh pilihan tersedia, atau tulis sendiri lewat Lainnya." },
  { title: "Ambil atau unggah foto", text: "Satu tombol untuk kamera atau galeri ponsel Anda." },
  { title: "Tentukan lokasi", text: "Geser pin di peta atau ketuk titik kejadian di Surabaya." },
  { title: "Kirim dan simpan kode", text: "Kode laporan langsung muncul untuk mengecek status." },
];

const TRUST = [
  {
    title: "Tanpa daftar akun",
    text: "Ambil foto, tentukan titik, dan kirim. Selesai dalam sekitar satu menit.",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Foto terlindungi",
    text: "Bukti tidak dipajang di halaman publik dan hanya bisa diakses lewat kode laporan.",
    icon: (
      <>
        <rect x="5" y="10" width="14" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
  },
  {
    title: "Status bisa dicek",
    text: "Setiap laporan mendapat kode unik untuk melihat statusnya kapan saja.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5 11 15l5-6" />
      </>
    ),
  },
];

const FAQ = [
  {
    question: "Siapa yang bisa mengirim laporan?",
    answer: "Siapa saja yang melihat pelanggaran lalu lintas di Surabaya. Tidak perlu akun atau data pribadi.",
  },
  {
    question: "Apa yang harus disiapkan?",
    answer: "Foto bukti, jenis pelanggaran, dan titik lokasi di peta. Plat nomor dan catatan boleh ditambahkan kalau ada.",
  },
  {
    question: "Bolehkah memakai foto dari galeri?",
    answer: "Boleh. Ketuk tombol foto, lalu pilih kamera atau galeri yang muncul di ponsel Anda.",
  },
  {
    question: "Bagaimana foto saya dijaga?",
    answer: "Foto disimpan privat, tidak diberikan alamat URL publik, dan hanya ditampilkan pada halaman laporan yang sesuai kode.",
  },
  {
    question: "Bagaimana cara mengecek status laporan?",
    answer: "Simpan kode laporan yang muncul setelah kirim, lalu buka tautan halaman laporan tersebut untuk melihat status terbaru.",
  },
  {
    question: "Apakah ini situs resmi pemerintah?",
    answer: "Ini layanan laporan warga. Kami tidak mewakili atau berafiliasi dengan Pemerintah Kota Surabaya.",
  },
];

async function trackReport(formData: FormData) {
  "use server";
  const code = String(formData.get("code") ?? "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, 32);
  if (!code) redirect("/");
  redirect(`/lapor/${code}`);
}

export default function Home() {
  return (
    <main className="flex-1 bg-white pb-20 text-navy">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-4 lg:px-8">
          <Image
            src="/emblem.png"
            alt="Lambang Sigap Surabaya"
            width={40}
            height={40}
            priority
            className="h-10 w-10 object-contain"
          />
          <div>
            <p className="text-[17px] font-extrabold tracking-[-0.02em]">Sigap Surabaya</p>
            <p className="text-[13px] text-navy/70">Lapor pelanggaran lalu lintas</p>
          </div>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:px-8 lg:py-20">
          <div>
            <p className="mb-6 flex items-center gap-2 text-[13px] font-semibold text-blue">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-orange" />
              Laporan warga untuk Surabaya
            </p>
            <h1 className="max-w-xl text-balance text-[44px] font-extrabold leading-[1.04] tracking-[-0.045em] lg:text-[72px]">
              Lihat pelanggaran? Lapor dalam satu menit.
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-[1.65] text-navy/70">
              Foto bukti, pilih jenis pelanggaran, dan geser pin di peta. Tanpa daftar akun, tanpa ribet.
            </p>
            <Link
              href="/lapor"
              className="mt-9 inline-flex min-h-14 items-center rounded-full bg-orange px-9 text-[15px] font-bold text-navy transition-[filter] hover:brightness-95"
            >
              Mulai lapor
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-2 text-[13px] text-navy/70">
              <span>Gratis</span>
              <span>Foto tetap privat</span>
              <span>Kode laporan langsung muncul</span>
            </div>
          </div>

          <div className="relative pb-6 lg:pb-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-blue-soft lg:aspect-[5/6]">
              <Image
                src="/hero-scenery.jpg"
                alt="Pemandangan kota Surabaya"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-blue/10" />
            </div>
            <div className="absolute -bottom-1 left-5 flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-[0_18px_45px_-24px_rgba(10,31,68,0.45)]">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-soft text-blue">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5">
                  <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
              </span>
              <div>
                <p className="text-[13px] font-bold">Surabaya</p>
                <p className="text-[12px] text-navy/70">Titik kejadian bisa digeser</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cara-lapor" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 id="cara-lapor" className="max-w-xl text-balance text-[32px] font-extrabold leading-[1.15] tracking-[-0.035em] lg:text-[44px]">
            Cara lapor dalam empat langkah
          </h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="bg-white p-6">
                <p className="text-[13px] font-bold tabular-nums text-blue">0{index + 1}</p>
                <h3 className="mt-5 text-[17px] font-bold">{step.title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-navy/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="jenis-pelanggaran" className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 id="jenis-pelanggaran" className="max-w-2xl text-balance text-[32px] font-extrabold leading-[1.15] tracking-[-0.035em] lg:text-[44px]">
            Jenis pelanggaran yang bisa dilaporkan
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-navy/70">
            Pilih yang paling sesuai agar laporan mudah ditindaklanjuti.
          </p>
          <div className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {CATEGORIES.map((item) => (
              <div key={item.key} className="flex gap-4 border-b border-line py-6">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <ViolationIcon category={item.key} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-[17px] font-bold">{item.label}</h3>
                  <p className="mt-1 text-[14px] leading-6 text-navy/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[14px] text-navy/70">
            Tidak menemukan jenisnya? Pilih <span className="font-semibold text-blue">Lainnya</span> dan tuliskan sendiri.
          </p>
        </div>
      </section>

      <section aria-labelledby="kenapa-lapor" className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.8fr_2fr] lg:gap-16 lg:px-8 lg:py-20">
          <h2 id="kenapa-lapor" className="text-balance text-[32px] font-extrabold leading-[1.15] tracking-[-0.035em] lg:text-[40px]">
            Kenapa lapor lewat Sigap Surabaya?
          </h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {TRUST.map((item) => (
              <div key={item.title} className="border-t-2 border-blue pt-5">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-blue">
                  {item.icon}
                </svg>
                <h3 className="mt-5 text-[17px] font-bold">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-6 text-navy/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq" className="mx-auto max-w-3xl px-5 py-16 lg:px-8 lg:py-20">
        <h2 id="faq" className="text-balance text-[32px] font-extrabold leading-[1.15] tracking-[-0.035em] lg:text-[40px]">
          Pertanyaan yang sering ditanya
        </h2>
        <div className="mt-8 border-t border-line">
          {FAQ.map((item) => (
            <details key={item.question} className="group border-b border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-5 py-4 text-left text-[15px] font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4 shrink-0 text-blue transition-transform group-open:rotate-180">
                  <path d="m5 8 5 5 5-5" />
                </svg>
              </summary>
              <p className="pb-5 pr-8 text-[14px] leading-6 text-navy/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="cek-status" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
          <h2
            id="cek-status"
            className="text-balance text-[32px] font-extrabold leading-[1.15] tracking-[-0.035em] lg:text-[40px]"
          >
            Cek status laporan
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-navy/70">
            Masukkan kode laporan yang muncul setelah kirim untuk melihat statusnya.
          </p>
          <form action={trackReport} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label htmlFor="tracking-code" className="sr-only">
              Kode laporan
            </label>
            <input
              id="tracking-code"
              name="code"
              type="text"
              required
              maxLength={32}
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder="SS-20261130-XXXXXX"
              className="min-h-14 flex-1 rounded-full border border-line bg-white px-5 text-base text-navy outline-none focus:border-blue focus:ring-2 focus:ring-blue/20"
            />
            <button
              type="submit"
              className="min-h-14 rounded-full bg-orange px-7 text-sm font-bold text-navy transition-[filter] hover:brightness-95 sm:text-base"
            >
              Lacak laporan
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-line bg-white px-5 py-8">
        <div className="mx-auto flex max-w-6xl items-center gap-3">
          <Image src="/emblem.png" alt="" width={28} height={28} className="h-7 w-7 object-contain" />
          <p className="text-[13px] text-navy/70">Sigap Surabaya — laporan warga, bukan situs resmi pemerintah.</p>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 flex justify-end border-t border-line bg-white/95 px-5 py-2 backdrop-blur">
        <Link
          href="/admin/login"
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[13px] font-semibold text-blue transition-colors hover:bg-blue-soft"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-4 w-4">
            <rect x="4" y="9" width="12" height="8" rx="2" />
            <path d="M7 9V6a3 3 0 0 1 6 0v3" />
          </svg>
          Admin
        </Link>
      </div>
    </main>
  );
}
