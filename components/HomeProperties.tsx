"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import PropertyCard from "./PropertyCard";
import PropertyModal from "./PropertyModal";
import Reveal from "./Reveal";
import { ArrowRight } from "./Icons";
import { properties, type Property } from "@/lib/data";

const tabs = ["All", "Industrial", "Residential", "Commercial"] as const;
type Tab = (typeof tabs)[number];

export default function HomeProperties() {
  const [tab, setTab] = useState<Tab>("All");
  const [active, setActive] = useState<Property | null>(null);

  const list = useMemo(
    () => properties.filter((p) => tab === "All" || p.status === tab).slice(0, 6),
    [tab]
  );

  return (
    <>
      <Reveal dir="down" className="mt-8 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pill !px-5 ${tab === t ? "pill-active" : ""}`}
          >
            {t}
          </button>
        ))}
      </Reveal>

      <div key={tab} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => {
          return (
            <div key={p.id} className="pop-in" style={{ animationDelay: `${i * 90}ms` }}>
              <PropertyCard property={p} onOpen={setActive} />
            </div>
          );
        })}
      </div>

      <Reveal dir="up" className="mt-12 text-center">
        <Link href="/plots" className="btn-primary !px-8">
          View All Plots <ArrowRight width={16} height={16} />
        </Link>
      </Reveal>

      <PropertyModal property={active} onClose={() => setActive(null)} />
    </>
  );
}
