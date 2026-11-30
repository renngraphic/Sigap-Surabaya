import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sigap Surabaya — Lapor Pelanggaran Lalu Lintas",
  description: "Lapor pelanggaran lalu lintas di Surabaya dalam satu menit, tanpa daftar akun.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
