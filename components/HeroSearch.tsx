"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SearchIcon } from "./Icons";

const tabs = ["All", "Industrial", "Residential", "Commercial"] as const;

export default function HeroSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (tab !== "All") params.set("tab", tab);
    router.push(`/plots${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <form onSubmit={submit} className="gradient-ring rounded-2xl bg-white p-3 shadow-soft">
      <div className="no-scrollbar mb-3 -mx-1 flex gap-2 overflow-x-auto px-1">
        {tabs.map((t) => (
          <button
            type="button"
            key={t}
            onClick={() => setTab(t)}
            className={`pill shrink-0 ${tab === t ? "pill-active" : ""}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="flex flex-1 items-center gap-2 rounded-xl bg-mist-100 px-4">
          <SearchIcon width={18} height={18} className="shrink-0 text-primary" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Plot no., size or road"
            enterKeyHint="search"
            className="w-full min-w-0 bg-transparent py-3.5 text-sm outline-none placeholder:text-ink-muted"
          />
        </div>
        <button type="submit" className="btn-primary sm:px-8">
          Search
        </button>
      </div>
    </form>
  );
}
