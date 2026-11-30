import type { ReactNode, SVGProps } from "react";

const ICONS: Record<string, ReactNode> = {
  LAMPU_MERAH: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="3" />
      <circle cx="12" cy="7" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="12" cy="17" r="1.4" />
    </>
  ),
  PARKIR_LIAR: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M10 17V8h2.5a2.5 2.5 0 0 1 0 5H10" />
    </>
  ),
  PUTAR_BALIK: (
    <>
      <path d="M17 14V7a5 5 0 0 0-10 0v7" />
      <path d="m4 11 3 3 3-3" />
    </>
  ),
  LAWAN_ARAH: (
    <>
      <path d="M4 8h13m-3-3 3 3-3 3" />
      <path d="M20 16H7m3-3-3 3 3 3" />
    </>
  ),
  HELM: (
    <>
      <path d="M4 14a8 8 0 0 1 16 0" />
      <path d="M3 14h18v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3z" />
      <path d="M8 14h8" />
    </>
  ),
  BALAP_LIAR: <path d="m13 2-8 11h6l-1 9 8-12h-6l1-8z" />,
  LAINNYA: (
    <>
      <circle cx="5" cy="12" r="1.4" />
      <circle cx="12" cy="12" r="1.4" />
      <circle cx="19" cy="12" r="1.4" />
    </>
  ),
};

export function ViolationIcon({
  category,
  ...props
}: { category: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {ICONS[category] ?? ICONS.LAINNYA}
    </svg>
  );
}
