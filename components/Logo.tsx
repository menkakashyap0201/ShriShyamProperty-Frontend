import Link from "next/link";
import { SITE } from "@/lib/site";

/** Brand logo: sunrise-over-farmland mark (public/logo-icon.svg) + wordmark. */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label={SITE.name}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-2.png"
        alt=""
        width={58}
        height={40}
        className="h-9 w-12 shrink-0 rounded-[14px] ring-white/70 transition duration-500 group-hover:rotate-6 group-hover:scale-105 sm:h-9 sm:w-12"
      />
      <span className="min-w-0 leading-none">
        <span
          className={`block whitespace-nowrap text-[1.35rem] font-extrabold tracking-tight sm:text-2xl ${
            light ? "text-white" : "bg-gradient-to-r from-primary to-sky bg-clip-text text-transparent"
          }`}
        >
          Shri Shyam
        </span>
        <span className="mt-1.5 flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-gold" />
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.34em] ${
              light ? "text-emerald-300" : "text-emerald-700"
            }`}
          >
            Property
          </span>
        </span>
      </span>
    </Link>
  );
}
