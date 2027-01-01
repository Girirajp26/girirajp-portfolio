"use client";

import { useEffect, useState } from "react";

const messages = { idle: "", copied: "Copied", failed: "Copying is blocked. Select the address instead." };

/** Copies text for visitors who have no email app set up. */
export default function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<keyof typeof messages>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 4000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
      <button
        type="button"
        onClick={copy}
        className="min-h-11 cursor-pointer rounded-full border border-edge px-5 py-2 transition-colors duration-200 hover:border-white"
      >
        {label}
      </button>
      <span role="status" className="text-silver">
        {messages[state]}
      </span>
    </div>
  );
}
