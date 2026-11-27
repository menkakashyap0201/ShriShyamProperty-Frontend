"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import PropertyModal from "./PropertyModal";
import Reveal from "./Reveal";
import { ChevronLeft, ChevronRight, GridIcon, ListIcon, SearchIcon } from "./Icons";
import { properties, type Property } from "@/lib/data";

const tabs = ["All", "Industrial", "Residential", "Commercial"] as const;
type Tab = (typeof tabs)[number];
const PAGE_SIZE = 6;

export default function PortfolioClient() {
  const params = useSearchParams();
  const initialTab = params.get("tab");
  const [tab, setTab] = useState<Tab>(
    tabs.includes(initialTab as Tab) && initialTab !== null ? (initialTab as Tab) : "All"
  );
  const [q, setQ] = useState(params.get("q") ?? "");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [active, setActive] = useState<Property | null>(null);

  const filtered = useMemo(
    () =>
      properties.filter(
        (p) =>
          (tab === "All" || p.status === tab) &&
          `${p.name} ${p.address} ${p.type} ${p.plotNos} ${p.areaLabel} ${p.road}`.toLowerCase().includes(q.toLowerCase())
      ),
    [tab, q]
  );

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  useEffect(() => setPage(1), [tab, q]);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const goTo = (n: number) => {
    setPage(n);
    document.getElementById("property-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div id="property-list" className="mx-auto max-w-7xl scroll-mt-28">
      {/* toolbar */}
      <Reveal dir="down">
        <div className="flex items-center justify-between gap-3">
          <div className="flex gap-2">
            {(
              [
                ["grid", GridIcon],
                ["list", ListIcon],
              ] as const
            ).map(([key, Icon]) => (
              <button
                key={key}
                aria-label={`${key} view`}
                onClick={() => setLayout(key)}
                className={`grid h-11 w-11 place-items-center rounded-lg border transition active:scale-90 sm:h-10 sm:w-10 ${
                  layout === key
                    ? "border-primary bg-primary text-white shadow-glow"
                    : "border-mist-200 bg-white text-ink-soft hover:border-primary/40"
                }`}
              >
                <Icon width={16} height={16} />
              </button>
            ))}
          </div>

          <div className="flex w-full max-w-[230px] items-center gap-2 sm:max-w-[280px] rounded-lg border border-mist-200 bg-white px-3 transition focus-within:border-primary focus-within:shadow-card">
            <SearchIcon width={16} height={16} className="shrink-0 text-ink-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search"
              className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-ink-muted"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pill !px-5 ${tab === t ? "pill-active" : ""}`}
            >
              {t}
            </button>
          ))}
        </div>
      </Reveal>

      {/* cards */}
      <div
        key={`${tab}-${q}-${page}-${layout}`}
        className={`mt-8 grid gap-6 ${
          layout === "grid" ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
        }`}
      >
        {visible.map((p, i) => {
          const dirs = ["left", "up", "right"] as const;
          return (
            <Reveal
              key={p.id}
              dir={layout === "list" ? (i % 2 === 0 ? "left" : "right") : dirs[i % 3]}
              delay={(i % 3) * 110}
            >
              <PropertyCard property={p} layout={layout} onOpen={setActive} />
            </Reveal>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="mx-auto mt-10 max-w-md rounded-2xl bg-white p-10 text-center shadow-card">
          <p className="text-lg font-bold text-ink">No plots found</p>
          <p className="mt-2 text-sm text-ink-muted">Try a different filter or search term.</p>
        </div>
      )}

      {/* pagination */}
      {pages > 1 && (
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          <button
            aria-label="Previous page"
            disabled={page === 1}
            onClick={() => goTo(page - 1)}
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink-soft shadow-card transition enabled:hover:bg-primary-50 disabled:opacity-40"
          >
            <ChevronLeft width={16} height={16} />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              onClick={() => goTo(n)}
              className={`grid h-11 w-11 place-items-center rounded-full text-xs font-bold transition active:scale-90 ${
                n === page
                  ? "bg-primary text-white shadow-glow"
                  : "bg-white text-ink-soft shadow-card hover:bg-primary-50"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            aria-label="Next page"
            disabled={page === pages}
            onClick={() => goTo(page + 1)}
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink-soft shadow-card transition enabled:hover:bg-primary-50 disabled:opacity-40"
          >
            <ChevronRight width={16} height={16} />
          </button>
        </div>
      )}

      <PropertyModal property={active} onClose={() => setActive(null)} />
    </div>
  );
}
