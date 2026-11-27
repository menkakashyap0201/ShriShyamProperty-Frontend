"use client";

import Link from "next/link";
import { mailtoLink } from "@/lib/site";
import { MailIcon } from "./Icons";
import { useEffect } from "react";
import SafeImage from "./SafeImage";
import { type Property, formatTotal } from "@/lib/data";
import { AreaIcon, CloseIcon, PinIcon, PlotIcon, RoadIcon } from "./Icons";

interface Props {
  property: Property | null;
  onClose: () => void;
}

/** Detail sheet — slides up from the bottom on phones, pops in on desktop. */
export default function PropertyModal({ property: p, onClose }: Props) {
  useEffect(() => {
    if (!p) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [p, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[60] flex items-end justify-center bg-navy/60 backdrop-blur-sm transition-opacity duration-500 sm:items-center sm:p-6 ${
        p ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={onClose}
    >
      {p && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="max-h-[92vh] max-h-[92dvh] w-full max-w-3xl animate-[sheetUp_0.6s_cubic-bezier(0.22,1,0.36,1)_both] overflow-y-auto rounded-t-3xl bg-white shadow-soft sm:rounded-3xl"
        >
          <div className="relative aspect-[16/9] w-full">
            <SafeImage
              src={p.image}
              alt={`${p.name} – open land`}
              fallback={p.fallback}
              fill
              sizes="(max-width:768px) 100vw, 768px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-card transition hover:rotate-90 active:scale-90"
            >
              <CloseIcon />
            </button>
            <span className="absolute left-3 top-3 max-w-[60%] truncate rounded-md bg-primary px-3 py-1 text-xs font-semibold text-white">
              {p.badge} · {p.status}
            </span>
            <span className="absolute bottom-4 left-4 rounded-md bg-primary px-4 py-2 text-sm font-bold text-white shadow-glow">
              {p.areaLabel}
            </span>
          </div>

          <div className="space-y-5 p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:p-8">
            <div>
              <h3 className="text-2xl font-bold text-ink">{p.name}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-soft">
                <span className="inline-flex items-center gap-1 rounded bg-emerald-600 px-2 py-0.5 font-semibold text-white">
                  Plot {p.plotNos}
                </span>
                <span className="flex items-center gap-1.5">
                  <PinIcon width={14} height={14} className="text-primary" /> {p.address}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 xs:grid-cols-3">
              {[
                { Icon: PlotIcon, v: p.plots ? `${p.plots} Plot${p.plots > 1 ? "s" : ""}` : "Multiple plots" },
                { Icon: RoadIcon, v: `${p.road} road` },
                { Icon: AreaIcon, v: formatTotal(p) },
              ].map(({ Icon, v }) => (
                <div
                  key={v}
                  className="flex flex-col items-center gap-1.5 rounded-xl bg-mist-100 px-2 py-4 text-center text-xs font-semibold text-ink-soft"
                >
                  <Icon className="text-primary" />
                  {v}
                </div>
              ))}
            </div>

            <div>
              <p className="text-sm font-bold text-ink">About this land</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.description}</p>
              <p className="mt-2 text-xs text-ink-muted">Type: {p.type}</p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-ghost flex-1">
                Book a Site Visit
              </Link>
              <a
                href={mailtoLink(
                  `Price enquiry — ${p.name} (Plot ${p.plotNos})`,
                  `Hello, I am interested in ${p.name}, Plot ${p.plotNos} (${p.areaLabel}) at Refinery Enclave. Please share price and availability.`
                )}
                className="btn-primary flex-1"
              >
                <MailIcon width={16} height={16} /> Email for Price
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
