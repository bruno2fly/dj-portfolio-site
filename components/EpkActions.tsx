"use client";

import { useState } from "react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* clipboard unavailable: the text is still selectable on the page */
        }
      }}
      className="no-print meta inline-flex h-11 items-center border border-line px-4 text-fg transition-colors duration-500 hover:border-accent hover:text-accent"
    >
      <span aria-live="polite">{copied ? "Copied ✓" : label}</span>
    </button>
  );
}

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print meta inline-flex h-12 items-center bg-accent px-6 font-semibold text-bg transition-opacity duration-500 hover:opacity-80"
    >
      Download EPK as PDF ↓
    </button>
  );
}
