import Link from "next/link";
import SafeImage from "./SafeImage";
import { ChevronRight, LeafIcon } from "./Icons";
import { heroFallbacks, heroImages } from "@/lib/data";

interface PageHeaderProps {
  title: string;
  crumb: string;
  subtitle?: string;
}

/** Banner with green farmland photo, dark overlay, dashed land-boundary frame, title + breadcrumb. */
export default function PageHeader({ title, crumb, subtitle }: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden px-5 pb-16 pt-32 text-center text-white sm:px-8 sm:pb-24 sm:pt-40">
      <SafeImage
        src={heroImages.cta}
        fallback={heroFallbacks.cta}
        alt="Green agricultural land"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/85 via-navy/70 to-primary/80" />
      <div className="dots pointer-events-none absolute inset-0 -z-10 opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-20 top-10 -z-10 h-64 w-64 animate-blob rounded-full bg-emerald-400/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-64 w-64 animate-blob rounded-full bg-gold/20 blur-3xl [animation-delay:-4s]" />
      <div className="pointer-events-none absolute inset-4 -z-10 rounded-[2rem] border-2 border-dashed border-white/25 sm:inset-6" />

      <div className="relative">
        <span className="hero-bottom inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest backdrop-blur">
          <LeafIcon width={14} height={14} /> Shri Shyam Property
        </span>
        <h1 className="hero-bottom mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="hero-bottom mx-auto mt-4 max-w-xl text-sm text-white/80 [animation-delay:150ms] sm:text-base">
            {subtitle}
          </p>
        )}
        <nav
          aria-label="Breadcrumb"
          className="hero-bottom mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-medium text-ink shadow-soft [animation-delay:250ms] sm:text-sm"
        >
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight width={14} height={14} className="text-ink-muted" />
          <span className="font-semibold text-primary">{crumb}</span>
        </nav>
      </div>
    </section>
  );
}
