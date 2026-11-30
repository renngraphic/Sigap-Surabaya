"use client";

import { useState } from "react";

export default function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy transition-colors hover:border-blue hover:text-blue"
    >
      {copied ? "Tersalin" : "Salin"}
    </button>
  );
}
