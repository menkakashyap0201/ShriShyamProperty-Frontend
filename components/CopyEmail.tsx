"use client";

import { useState } from "react";
import { CheckIcon } from "./Icons";
import { SITE } from "@/lib/site";

/** One-tap "Copy email" button (works on phones; falls back to a text selection prompt). */
export default function CopyEmail() {
  const [done, setDone] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = SITE.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {}
      document.body.removeChild(ta);
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 active:scale-95 xs:flex-1"
    >
      {done ? (
        <>
          <CheckIcon width={16} height={16} /> Copied!
        </>
      ) : (
        "Copy Email"
      )}
    </button>
  );
}
