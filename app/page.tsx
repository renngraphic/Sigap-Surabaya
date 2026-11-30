import Image from "next/image";
import Link from "next/link";

const STEPS = [
  { title: "Pilih jenis pelanggaran", text: "Parkir liar, lampu merah, helm, atau pilih Lainnya." },
  { title: "Ambil foto bukti", text: "Foto dari ponsel; ukurannya dikecilkan otomatis sebelum dikirim." },
  { title: "Tentukan lokasi", text: "Geser pin di peta atau ketuk titik kejadian di Surabaya." },
  { title: "Kirim dan simpan kode", text: "Kode laporan langsung muncul untuk mengecek status." },
];

const TRUST = [
  { title: "Tanpa daftar akun", text: "Ambil foto, tentukan titik, dan kirim. Selesai dalam sekitar satu menit." },
  { title: "Foto terlindungi", text: "Bukti tidak dipajang di halaman publik dan hanya bisa diakses lewat kode laporan." },
  { title: "Status bisa dicek", text: "Setiap laporan mendapat kode unik untuk melihat statusnya kapan saja." },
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

export default function Home() {
  return (
    <main className="flex-1">
      <header className="border-b border-navy/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Image src="/emblem.png" alt="Lambang Sigap Surabaya" width={44} height={44} priority className="h-11 w-11" />
          <div>
            <p className="text-base font-extrabold tracking-tight text-navy">Sigap Surabaya</p>
            <p className="text-xs text-navy/60">Lapor pelanggaran lalu lintas</p>
          </div>
        </div>
      </header>

      <section className="relative isolate overflow-hidden bg-navy">
        <Image
          src="/hero-scenery.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-center"
        />
        <div className="absolute inset-0 -z-10 bg-navy/80" />
        <div className="mx-auto flex min-h-[520px] max-w-6xl flex-col justify-center px-4 py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-orange">Laporan warga untuk Surabaya</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white lg:text-6xl">
            Lihat pelanggaran? Lapor dalam satu menit.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/80 lg:text-lg">
            Foto bukti, pilih jenis pelanggaran, dan geser pin di peta. Tanpa daftar akun, tanpa ribet.
          </p>
          <Link
            href="/lapor"
            className="mt-8 inline-flex min-h-14 w-fit items-center gap-3 rounded-xl bg-orange px-8 py-4 text-base font-bold text-navy transition-opacity hover:opacity-90"
          >
            Mulai lapor
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
              <path d="M7 4l6 6-6 6V4z" />
            </svg>
          </Link>
          <p className="mt-4 text-sm text-white/70">Gratis · Foto tetap privat · Kode laporan langsung muncul</p>
        </div>
      </section>

      <section aria-labelledby="cara-lapor" className="border-b border-navy/10 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 lg:px-8">
          <h2 id="cara-lapor" className="text-2xl font-extrabold tracking-tight text-navy lg:text-3xl">
            Cara lapor dalam 4 langkah
          </h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-navy/10 bg-neutral p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange text-sm font-extrabold text-navy">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">{step.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-navy/60">Seluruhnya biasanya selesai dalam sekitar satu menit.</p>
        </div>
      </section>

      <section aria-labelledby="kenapa-lapor" className="mx-auto max-w-6xl px-4 py-14 lg:px-8">
        <h2 id="kenapa-lapor" className="text-2xl font-extrabold tracking-tight text-navy lg:text-3xl">
          Kenapa lapor lewat Sigap Surabaya?
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TRUST.map((item, index) => (
            <div key={item.title} className="rounded-2xl border border-navy/10 bg-white p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-sm font-extrabold text-orange">
                0{index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-navy/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq" className="mx-auto max-w-3xl px-4 pb-16 lg:px-8">
        <h2 id="faq" className="text-2xl font-extrabold tracking-tight text-navy lg:text-3xl">
          Pertanyaan yang sering ditanya
        </h2>
        <div className="mt-6 rounded-2xl border border-navy/10 bg-white px-5">
          {FAQ.map((item) => (
            <details key={item.question} className="group border-b border-navy/10 last:border-0">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-semibold text-navy [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-5 w-5 shrink-0 text-orange transition-transform group-open:rotate-180"
                >
                  <path d="M5 7l5 5 5-5H5z" />
                </svg>
              </summary>
              <p className="pb-5 pr-9 text-sm leading-6 text-navy/70">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-navy/10 bg-white px-4 py-6 text-center text-xs text-navy/60">
        Sigap Surabaya — laporan warga, bukan situs resmi pemerintah.
      </footer>
    </main>
  );
}
