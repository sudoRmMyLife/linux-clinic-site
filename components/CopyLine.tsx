"use client";

import { useEffect, useRef, useState } from "react";

type CopyLineProps = {
  command: string;
  label?: string;
};

/**
 * A prescription-style command line with a copy stamp, matching the
 * install pad on the home page. Falls back to selecting the text when
 * the clipboard is unavailable.
 */
export default function CopyLine({ command, label }: CopyLineProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const codeRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2600);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("copied");
    } catch {
      const node = codeRef.current;
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus("manual");
    }
  }

  return (
    <div className="docs-command">
      <code className="docs-command-code" ref={codeRef}>
        <span className="docs-command-prompt" aria-hidden="true">
          ${" "}
        </span>
        {command}
      </code>
      <button
        className="copy-stamp docs-copy"
        type="button"
        onClick={copy}
        aria-label={label ?? `Copy command: ${command}`}
      >
        {status === "copied" ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {status === "copied" && "Command copied."}
        {status === "manual" && "Copy did not work here, so the command is selected."}
      </span>
    </div>
  );
}
