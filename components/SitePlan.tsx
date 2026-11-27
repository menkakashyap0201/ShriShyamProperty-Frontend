"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "./Reveal";
import {
  ArrowRight,
  AreaIcon,
  CloseIcon,
  LeafIcon,
  PlotIcon,
  RoadIcon,
  SearchIcon,
} from "./Icons";
import { landSummary, properties, roads } from "@/lib/data";

const inr = (n: number) => n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const SQFT = 9; // 1 sq. yd (gaj) = 9 sq. ft

const legend = [
  { c: "#8BD450", l: "Industrial plots" },
  { c: "#F7D84A", l: "Residential plots" },
  { c: "#D9D9D9", l: "Commercial" },
  { c: "#7FB8F0", l: "Community" },
  { c: "#F2955A", l: "CETP" },
];

const highlights = [
  "Approved layout plan",
  "Wide roads up to 20.22 m",
  "Green belt on main road",
  "Corner plots available",
  "Clear boundaries & marking",
  "Registry support",
];

/* ---------- donut ---------- */
function Donut() {
  const total = landSummary.totalSqYds;
  const used = landSummary.rows.reduce((a, r) => a + r.sqyds, 0);
  const slices = [
    ...landSummary.rows,
    { label: "Roads & services", sqyds: total - used, pct: 0, color: "#CBD3DF" },
  ];
  const R = 70;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative shrink-0">
        <svg viewBox="0 0 200 200" className="h-44 w-44 -rotate-90">
          <circle cx="100" cy="100" r={R} fill="none" stroke="#F1F3F6" strokeWidth="26" />
          {slices.map((s) => {
            const len = (s.sqyds / total) * C;
            const el = (
              <circle
                key={s.label}
                cx="100"
                cy="100"
                r={R}
                fill="none"
                stroke={s.color}
                strokeWidth="26"
                strokeDasharray={`${Math.max(len - 2, 0)} ${C}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return el;
          })}
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="text-2xl font-extrabold text-primary">22.03</p>
            <p className="text-[11px] font-medium text-ink-muted">Acres</p>
          </div>
        </div>
      </div>
      <ul className="w-full space-y-2.5">
        {slices.map((s) => (
          <li key={s.label} className="flex items-center justify-between gap-3 text-xs">
            <span className="flex items-center gap-2 font-semibold text-ink">
              <span className="h-3 w-3 rounded-full" style={{ background: s.color }} />
              {s.label}
            </span>
            <span className="text-ink-soft">
              {inr(s.sqyds)} <span className="text-ink-muted">({((s.sqyds / total) * 100).toFixed(1)}%)</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SitePlan() {
  const [zoom, setZoom] = useState(false);
  const [sel, setSel] = useState(properties[0].id);
  const b = properties.find((p) => p.id === sel)!;

  useEffect(() => {
    if (!zoom) return;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setZoom(false);
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [zoom]);

  const gaj = landSummary.totalSqYds;

  return (
    <section className="relative overflow-hidden bg-white section-pad">
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 animate-blob rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <Reveal dir="down" className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">
            <LeafIcon width={14} height={14} /> Layout Plan
          </span>
          <h2 className="h-section mt-5">
            Refinery Enclave <span className="text-gradient">site plan</span>
          </h2>
          <p className="mt-4 text-sm text-ink-soft sm:text-base">
  Approved layout showing every plot number, plot size, and road width. All plots are measured in square yards (sq. yds.).
</p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* ---------- LEFT: plan + size guide (stretches to match right) ---------- */}
          <Reveal dir="left" className="flex lg:col-span-5">
            <div className="flex w-full flex-col rounded-[2rem] border-2 border-dashed border-emerald-600/50 bg-gradient-to-b from-emerald-50 to-white p-3 shadow-soft">
              <div className="relative overflow-hidden rounded-2xl bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/site-plan.jpg" alt="Refinery Enclave layout plan" className="h-auto w-full" />
                <button
                  onClick={() => setZoom(true)}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:-translate-y-0.5 active:scale-95"
                >
                  <SearchIcon width={14} height={14} /> Zoom plan
                </button>
              </div>

              <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 px-2">
                {legend.map((l) => (
                  <span key={l.l} className="flex items-center gap-1.5 text-[11px] font-medium text-ink-soft">
                    <span className="h-3 w-3 rounded border border-black/10" style={{ background: l.c }} />
                    {l.l}
                  </span>
                ))}
              </div>

              {/* plot size guide — fills whatever height is left */}
              <div className="mt-4 flex min-h-[220px] flex-1 flex-col rounded-2xl bg-white p-4 shadow-card">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-bold text-ink">Plot size guide</p>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">gaj → sq.ft</span>
                </div>
                <div className="relative flex-1">
                  <ul className="no-scrollbar absolute inset-0 space-y-1.5 overflow-y-auto pr-1">
                    {properties.map((p) => {
                      const first = parseFloat(p.areaLabel.replace(/,/g, ""));
                      return (
                        <li
                          key={p.id}
                          onClick={() => setSel(p.id)}
                          className={`flex cursor-pointer flex-wrap items-center justify-between gap-x-2 gap-y-0.5 rounded-lg px-3 py-2.5 text-xs transition ${
                            sel === p.id ? "bg-primary text-white" : "bg-mist-100 text-ink-soft hover:bg-primary-50"
                          }`}
                        >
                          <span className="font-semibold">
                            {/^\d/.test(p.plotNos) ? `Plots ${p.plotNos}` : p.name.replace("Residential Plots — ", "Res. ")}
                          </span>
                          <span className="text-right">
                            {first.toLocaleString("en-IN")} gaj
                            <span className={sel === p.id ? "text-white/70" : "text-ink-muted"}>
                              {" "}· ≈{inr(Math.round(first * SQFT))} sq.ft
                            </span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>

              <Link href="/contact" className="btn-primary mt-4 w-full">
                Book a Free Site Visit <ArrowRight width={16} height={16} />
              </Link>
            </div>
          </Reveal>

          {/* ---------- RIGHT: details ---------- */}
          <div className="space-y-6 lg:col-span-7">
            {/* total land */}
            <Reveal dir="right">
              <div className="relative overflow-hidden rounded-3xl bg-navy-gradient p-6 text-white shadow-soft sm:p-8">
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 animate-blob rounded-full bg-sky/30 blur-3xl" />
                <p className="relative text-xs font-semibold uppercase tracking-widest text-white/60">
                  Total planned land
                </p>
                <p className="relative mt-1 text-2xl font-extrabold xs:text-3xl sm:text-4xl">
                  {inr(gaj)} <span className="text-lg font-semibold text-white/70">sq. yds (gaj)</span>
                </p>
                <div className="relative mt-5 grid grid-cols-3 gap-2 text-center sm:gap-3">
                  {[
                    [landSummary.acres.toString(), "Acres"],
                    [inr(gaj * SQFT), "Sq. Ft."],
                    [(landSummary.acres * 0.404686).toFixed(2), "Hectares"],
                  ].map(([v, l]) => (
                    <div key={l} className="rounded-2xl bg-white/10 p-2.5 backdrop-blur sm:p-3">
                      <p className="break-words text-sm font-bold xs:text-base sm:text-lg">{v}</p>
                      <p className="text-[11px] text-white/60">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* donut */}
            <Reveal dir="up">
              <div className="card border border-mist-200 p-6 sm:p-8">
                <h3 className="mb-5 text-base font-bold text-ink">Land use breakdown</h3>
                <Donut />
              </div>
            </Reveal>

            {/* block explorer */}
            <Reveal dir="right">
              <div className="card border border-mist-200 p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-ink">Explore plot blocks</h3>
                  <span className="text-[11px] text-ink-muted">Tap a block</span>
                </div>
                <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
                  {properties.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSel(p.id)}
                      className={`pill shrink-0 !px-4 ${sel === p.id ? "pill-active" : ""}`}
                    >
                      {p.plotNos.includes("–") || /^\d/.test(p.plotNos) ? `Plots ${p.plotNos}` : p.name.replace("Residential Plots — ", "Res. ")}
                    </button>
                  ))}
                </div>

                <div key={b.id} className="pop-in mt-4 rounded-2xl border-2 border-dashed border-emerald-600/40 bg-emerald-50/50 p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white">
                      {b.status}
                    </span>
                    <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-primary shadow-card">
                      {b.badge}
                    </span>
                  </div>
                  <h4 className="mt-3 text-lg font-bold text-ink">{b.name}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{b.description}</p>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
                    {[
                      { I: PlotIcon, l: "Plots", v: b.plots ? String(b.plots) : "Many" },
                      { I: AreaIcon, l: "Plot size", v: b.areaLabel.replace(" sq.yds", "") },
                      { I: RoadIcon, l: "Road", v: b.road },
                      { I: AreaIcon, l: "Total area", v: b.totalArea ? `${inr(b.totalArea)}` : "—" },
                    ].map(({ I, l, v }) => (
                      <div key={l} className="rounded-xl bg-white p-3 shadow-card">
                        <I width={16} height={16} className="text-emerald-700" />
                        <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-muted">{l}</p>
                        <p className="text-xs font-bold text-ink">{v}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link href="/contact" className="btn-primary !py-3">
                      Enquire for Price <ArrowRight width={16} height={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* roads */}
            <Reveal dir="up">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {roads.map((r) => (
                  <div
                    key={r.w}
                    className="group rounded-2xl border border-mist-200 bg-white p-4 text-center transition duration-500 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-soft"
                  >
                    <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700 transition group-hover:rotate-6 group-hover:bg-emerald-600 group-hover:text-white">
                      <RoadIcon width={22} height={22} />
                    </span>
                    <p className="mt-2 text-lg font-extrabold text-ink">{r.w}</p>
                    <p className="text-[11px] text-ink-muted">{r.t}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* highlights */}
            <Reveal dir="left">
              <div className="flex flex-wrap gap-2">
                {highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full border border-emerald-600/30 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-800"
                  >
                    ✓ {h}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* zoom lightbox */}
      {zoom && (
        <div className="fixed inset-0 z-[70] bg-navy/90 backdrop-blur-sm" onClick={() => setZoom(false)}>
          <button
            aria-label="Close"
            onClick={() => setZoom(false)}
            className="fixed right-4 top-[calc(1rem+env(safe-area-inset-top,0px))] z-10 grid h-11 w-11 place-items-center rounded-full bg-white text-ink shadow-card"
          >
            <CloseIcon />
          </button>
          <p className="pointer-events-none fixed bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-white/90 px-4 py-2 text-[11px] font-semibold text-ink shadow-card sm:hidden">
            Drag to move · pinch to zoom
          </p>
          <div
            className="h-full overflow-auto p-3 sm:p-4"
            style={{ WebkitOverflowScrolling: "touch" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* on phones the plan opens at 2.2x width so plot numbers are readable — just drag to pan */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/site-plan.jpg"
              alt="Refinery Enclave layout plan (zoom)"
              className="mx-auto h-auto w-[220%] max-w-none rounded-xl bg-white sm:w-full sm:max-w-4xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
