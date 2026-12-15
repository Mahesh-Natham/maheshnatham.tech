"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Copies the email address and confirms in place. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      className="readout inline-flex items-center gap-2 rounded-full border border-rule-2 px-4 py-3 text-fg transition-colors hover:border-fg-3 hover:bg-panel-2"
    >
      {copied ? <Check size={14} className="text-volt" aria-hidden /> : <Copy size={14} aria-hidden />}
      <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}
