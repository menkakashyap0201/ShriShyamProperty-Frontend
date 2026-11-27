"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SafeImage from "./SafeImage";
import Reveal from "./Reveal";
import { ChevronLeft, ChevronRight, QuoteIcon, StarIcon } from "./Icons";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState<"next" | "prev">("next");
  const paused = useRef(false);
  const n = testimonials.length;

  const go = useCallback(
    (to: number, d: "next" | "prev") => {
      setDir(d);
      setI((to + n) % n);
    },
    [n]
  );

  useEffect(() => {
    const t = setInterval(() => {
      if (!paused.current) go(i + 1, "next");
    }, 5500);
    return () => clearInterval(t);
  }, [i, go]);

  const t = testimonials[i];

  // swipe left / right on phones
  const touchX = useRef<number | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
    paused.current = true;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current !== null) {
      const dx = e.changedTouches[0].clientX - touchX.current;
      if (Math.abs(dx) > 45) go(i + (dx < 0 ? 1 : -1), dx < 0 ? "next" : "prev");
    }
    touchX.current = null;
    paused.current = false;
  };

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-5 lg:gap-14"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Active quote — right → left / left → right depending on direction */}
      <Reveal dir="left" className="lg:col-span-3">
        <div className="relative overflow-hidden rounded-3xl bg-navy-gradient p-7 text-white shadow-soft sm:p-12">
          <QuoteIcon
            width={90}
            height={90}
            className="pointer-events-none absolute -right-2 -top-2 text-white/10"
          />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 animate-blob rounded-full bg-sky/25 blur-3xl" />

          <div
            key={i}
            className="relative min-h-[220px]"
            style={{
              animation: `${dir === "next" ? "slideFromRight" : "slideFromLeft"} 0.7s cubic-bezier(0.22,1,0.36,1) both`,
            }}
          >
            <div className="flex text-star">
              {[...Array(5)].map((_, k) => (
                <StarIcon
                  key={k}
                  width={18}
                  height={18}
                  className={k < Math.round(t.rating) ? "" : "opacity-30"}
                />
              ))}
            </div>
            <p className="mt-5 text-base font-medium leading-relaxed xs:text-lg sm:text-2xl sm:leading-relaxed">
              “{t.text}”
            </p>
            <div className="mt-8 flex items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-white/40">
                <SafeImage src={t.image} alt={t.name} fill sizes="56px" className="object-cover" />
              </div>
              <div>
                <p className="font-semibold">{t.name}</p>
                <p className="text-xs text-white/60">{t.role}</p>
              </div>
            </div>
          </div>

          <div className="relative mt-8 flex items-center justify-between">
            <div className="flex gap-2">
              {testimonials.map((_, k) => (
                <button
                  key={k}
                  aria-label={`Go to testimonial ${k + 1}`}
                  onClick={() => go(k, k > i ? "next" : "prev")}
                  className={`relative h-2 rounded-full transition-all duration-500 before:absolute before:-inset-x-1 before:-inset-y-3 before:content-[''] ${
                    k === i ? "w-8 bg-white" : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                aria-label="Previous"
                onClick={() => go(i - 1, "prev")}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white hover:text-primary active:scale-90"
              >
                <ChevronLeft width={18} height={18} />
              </button>
              <button
                aria-label="Next"
                onClick={() => go(i + 1, "next")}
                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:bg-white hover:text-primary active:scale-90"
              >
                <ChevronRight width={18} height={18} />
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Client list */}
      <div className="space-y-3 lg:col-span-2">
        {testimonials.map((c, k) => (
          <Reveal key={c.name} dir="right" delay={k * 90}>
            <button
              onClick={() => go(k, k > i ? "next" : "prev")}
              className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-500 ${
                k === i
                  ? "border-primary/30 bg-white shadow-soft"
                  : "border-transparent bg-white/60 hover:bg-white hover:shadow-card"
              }`}
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
                <SafeImage src={c.image} alt={c.name} fill sizes="48px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className={`text-sm font-semibold ${k === i ? "text-primary" : "text-ink"}`}>
                  {c.name}
                </p>
                <p className="truncate text-xs text-ink-muted">{c.role}</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-ink-soft">
                <StarIcon width={13} height={13} className="text-star" /> {c.rating}
              </span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
