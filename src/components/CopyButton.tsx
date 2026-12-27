"use client";

import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

const STATUS_TEXT: Record<Status, string> = {
  idle: "",
  copied: "Copied",
  failed: "Copy failed. Select the text instead.",
};

/** Copies text to the clipboard and announces the result to screen readers. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="copy">
      <button type="button" className="button small" onClick={copy} aria-label={label}>
        Copy prompt
      </button>
      <span className="copy-status" aria-live="polite">
        {STATUS_TEXT[status]}
      </span>
    </div>
  );
}
