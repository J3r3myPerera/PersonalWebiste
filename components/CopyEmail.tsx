"use client";

import { useEffect, useState } from "react";
import { EMAIL } from "@/lib/content";

const labels = {
  idle: "Copy address",
  copied: "Copied",
  failed: "Copying is blocked here",
};

export default function CopyEmail() {
  const [state, setState] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button type="button" onClick={copy} className="link min-h-[44px]">
      <span aria-live="polite">{labels[state]}</span>
    </button>
  );
}
