"use client";

import { useState } from "react";
import SafeImage from "./SafeImage";
import { type Property } from "@/lib/data";
import { HeartIcon, LeafIcon, PinIcon, PlotIcon, RoadIcon, AreaIcon } from "./Icons";

interface Props {
  property: Property;
  layout?: "grid" | "list";
  onOpen?: (p: Property) => void;
}

const catColor: Record<string, string> = {
  Industrial: "bg-primary text-white",
  Residential: "bg-star text-ink",
  Commercial: "bg-sky text-white",
};

export default function PropertyCard({ property: p, layout = "grid", onOpen }: Props) {
  const [liked, setLiked] = useState(false);
  const list = layout === "list";

  return (
    <article
      onClick={() => onOpen?.(p)}
      className={`group card cursor-pointer overflow-hidden border-2 border-emerald-700/15 transition-all duration-500 hover:-translate-y-2 hover:border-emerald-600/60 hover:shadow-soft ${
        list ? "flex flex-col sm:flex-row" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          list ? "aspect-[16/10] sm:aspect-auto sm:w-72 sm:shrink-0 lg:w-80" : "aspect-[16/11]"
        }`}
      >
        <SafeImage
          src={p.image}
          fallback={p.fallback}
          alt={`${p.name} – open land`}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 30vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
        {/* land boundary border */}
        <div className="pointer-events-none absolute inset-3 rounded-lg border-2 border-dashed border-white/70 transition-all duration-500 group-hover:inset-2" />

        <span className="absolute left-5 top-5 rounded-md bg-emerald-600 px-3 py-1 text-[11px] font-semibold text-white shadow-glow">
          {p.badge}
        </span>
        <span
          className={`absolute right-16 top-5 max-w-[36%] truncate rounded-md px-2.5 py-1 text-[11px] font-semibold backdrop-blur ${catColor[p.status]}`}
        >
          {p.status}
        </span>

        <button
          aria-label="Save plot"
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
          className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full backdrop-blur transition active:scale-75 ${
            liked ? "bg-primary text-white" : "bg-white/90 text-ink-soft"
          }`}
        >
          <HeartIcon width={16} height={16} fill={liked ? "currentColor" : "none"} />
        </button>

        <span className="absolute bottom-5 left-5 rounded-md bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white shadow-glow">
          {p.areaLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold xs:text-lg text-ink transition-colors group-hover:text-primary">
          {p.name}
        </h3>

        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <LeafIcon width={14} height={14} /> {p.type} · Plot {p.plotNos}
        </p>
        <p className="mt-2 flex items-center gap-2 text-xs text-ink-soft">
          <PinIcon width={14} height={14} className="shrink-0 text-primary" />
          <span className="truncate">{p.address}</span>
        </p>

        <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg bg-mist-100 px-2.5 py-2.5 text-[11px] font-medium text-ink-soft xs:gap-2 xs:px-3">
          <span className="flex min-w-0 items-center gap-1">
            <PlotIcon width={15} height={15} className="text-primary" />
            {p.plots ? `${p.plots} Plot${p.plots > 1 ? "s" : ""}` : "Many"}
          </span>
          <span className="flex min-w-0 items-center gap-1">
            <RoadIcon width={15} height={15} className="text-primary" /> {p.road.split(" /")[0]}
          </span>
          <span className="flex min-w-0 items-center gap-1">
            <AreaIcon width={15} height={15} className="text-primary" /> sq.yds
          </span>
        </div>
      </div>
    </article>
  );
}
