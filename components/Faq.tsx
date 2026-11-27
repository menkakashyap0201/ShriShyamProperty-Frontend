"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { PlusIcon } from "./Icons";

interface Item {
  q: string;
  a: string;
}

export default function Faq({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={f.q} dir={i % 2 === 0 ? "right" : "up"} delay={i * 70}>
            <div
              className={`rounded-2xl border bg-white transition-all duration-500 ${
                isOpen
                  ? "border-primary/30 shadow-soft"
                  : "border-mist-200 shadow-card hover:border-primary/20"
              }`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 text-left"
              >
                <span
                  className={`text-sm font-semibold transition-colors sm:text-base ${
                    isOpen ? "text-primary" : "text-ink"
                  }`}
                >
                  {f.q}
                </span>
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-500 ${
                    isOpen ? "rotate-[135deg] bg-primary text-white" : "bg-primary-50 text-primary"
                  }`}
                >
                  <PlusIcon width={16} height={16} />
                </span>
              </button>
              <div
                className={`grid transition-all duration-500 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-ink-soft">{f.a}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
