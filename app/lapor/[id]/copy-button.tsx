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
      className="min-h-10 rounded-lg border-2 border-white/20 px-3 py-2 text-sm font-bold text-white hover:border-orange"
    >
      {copied ? "Tersalin" : "Salin"}
    </button>
  );
}
