import Link from "next/link";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import SafeImage from "@/components/SafeImage";
import HeroSearch from "@/components/HeroSearch";
import HomeProperties from "@/components/HomeProperties";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import SitePlan from "@/components/SitePlan";
import {
  ArrowRight,
  ArrowUpRight,
  AwardIcon,
  PlotIcon,
  LeafIcon,
  RoadIcon,
  CheckIcon,
  KeyIcon,
  MailIcon,
  PinIcon,
  ShieldIcon,
  StarIcon,
  UsersIcon,
} from "@/components/Icons";
import { faqs, heroFallbacks, heroImages, stats, testimonials } from "@/lib/data";
import { SITE, mailtoLink } from "@/lib/site";

const aboutPoints = [
  {
    icon: ShieldIcon,
    title: "Clear Titles",
    text: "Every plot is checked for ownership papers and approved layout.",
  },
  {
    icon: KeyIcon,
    title: "Easy Site Visits",
    text: "Book a visit in two taps and walk your plot with our team.",
  },
  {
    icon: UsersIcon,
    title: "Land Experts",
    text: "Friendly local experts guide you from plot choice to registry.",
  },
  {
    icon: PlotIcon,
    title: "Every Plot Size",
    text: "From 150 sq. yds residential to 5,300 sq. yds commercial land.",
  },
];

const checks = [
  "Transparent pricing with no hidden charges",
  "Registry and paperwork support included",
  "Wide 9 m to 20.22 m roads and green belt around the land",
];

export default function HomePage() {
  return (
    <>
      {/* ================= 1. HERO ================= */}
      <section className="relative overflow-hidden bg-white px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:px-12 lg:pb-28 lg:pt-40">
        <div className="dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
        <div className="pointer-events-none absolute -left-28 top-20 h-80 w-80 animate-blob rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 top-64 h-96 w-96 animate-blob rounded-full bg-sky/15 blur-3xl [animation-delay:-6s]" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-14">
          {/* text — enters from LEFT */}
          <div className="hero-left">
            <span className="eyebrow !text-[10px] sm:!text-xs">
              <LeafIcon width={14} height={14} /> Shri Shyam Property · Refinery Enclave
            </span>
            <h1 className="mt-6 text-[1.75rem] font-bold leading-[1.12] tracking-tight text-ink min-[360px]:text-[2rem] xs:text-4xl sm:text-5xl lg:text-6xl">
              Own the land
              <br />
              where your future
              <br />
              will <span className="text-gradient">grow.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-soft">
              Explore open industrial, residential and commercial plots in
              Refinery Enclave. Every plot size and road width is shown as per
              the approved layout plan. Compare and book a site visit in minutes.
            </p>

           

            {/* Email-first contact (phone removed) */}
            <a
              href={mailtoLink()}
              className="group mt-5 flex max-w-xl items-center gap-3 rounded-2xl border border-primary/15 bg-primary-50/70 p-3 sm:pr-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary-50 hover:shadow-card"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow transition duration-500 group-hover:rotate-6">
                <MailIcon width={20} height={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                  Email us for price &amp; site visit
                </span>
                <span className="block [overflow-wrap:anywhere] text-[13px] font-bold text-primary sm:text-sm">{SITE.email}</span>
              </span>
              <ArrowUpRight width={18} height={18} className="hidden shrink-0 text-primary transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block" />
            </a>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {testimonials.slice(0, 4).map((t) => (
                    <div
                      key={t.name}
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white"
                    >
                      <SafeImage src={t.image} alt={t.name} fill sizes="40px" className="object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-star">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} width={13} height={13} />
                    ))}
                  </div>
                  <p className="text-xs font-medium text-ink-soft">850+ happy land owners</p>
                </div>
              </div>
            </div>
          </div>

          {/* visuals — enter from RIGHT */}
          <div className="hero-right relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="relative ml-auto aspect-[4/4.4] w-[88%] overflow-hidden rounded-[2rem] shadow-soft">
              <SafeImage
                src={heroImages.main}
                fallback={heroFallbacks.main}
                alt="Green open agricultural land"
                fill
                priority
                sizes="(max-width:1024px) 90vw, 560px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
            </div>

            <div className="absolute -left-1 bottom-8 aspect-square w-[40%] animate-float-slow overflow-hidden rounded-3xl border-4 border-white shadow-soft sm:-left-6">
              <SafeImage src={heroImages.second} alt="Farm land rows" fallback={heroFallbacks.second} fill sizes="220px" className="object-cover" />
            </div>

            <div className="absolute right-0 top-6 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-soft sm:-right-4">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient text-white shadow-glow">
                <KeyIcon width={20} height={20} />
              </span>
              <div>
                <p className="text-[11px] text-ink-muted">Plots sold</p>
                <p className="text-sm font-bold text-ink">
                  <Counter to={1200} suffix="+" />
                </p>
              </div>
            </div>

            <div className="absolute bottom-2 right-2 hidden animate-float-slow items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-soft sm:flex">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary">
                <AwardIcon width={22} height={22} />
              </span>
              <div>
                <p className="text-[11px] text-ink-muted">Rated by clients</p>
                <p className="flex items-center gap-1 text-sm font-bold text-ink">
                  4.9 <StarIcon width={13} height={13} className="text-star" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST STRIP ================= */}
      <section className="relative z-10 -mt-8 px-4 sm:-mt-10 sm:px-8 lg:px-12">
        <Reveal dir="up">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-3xl border-2 border-dashed border-emerald-600/40 bg-emerald-600/20 shadow-soft lg:grid-cols-4">
            {[
              [ShieldIcon, "Clear Title", "Approved layout & papers"],
              [RoadIcon, "Wide Roads", "9 m to 20.22 m roads"],
              [LeafIcon, "Green Surroundings", "Green belt & open land"],
              [KeyIcon, "Free Site Visit", "See your plot on ground"],
            ].map(([I, t, d]: any) => (
              <div key={t} className="flex flex-col items-start gap-2 bg-white p-3.5 xs:flex-row xs:items-center xs:gap-3 sm:p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                  <I width={22} height={22} />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink">{t}</p>
                  <p className="text-[11px] text-ink-muted">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ================= 2. ABOUT ================= */}
      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* images — from LEFT */}
          <Reveal dir="left">
            <div className="relative mx-auto max-w-lg pb-10 pr-10 lg:mx-0">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem] shadow-soft">
                <SafeImage
                  src={heroImages.about1}
                  alt="Open green land"
                  fallback={heroFallbacks.about1}
                  fill
                  sizes="(max-width:1024px) 90vw, 520px"
                  className="object-cover transition duration-[1400ms] hover:scale-105"
                />
              </div>
              <div className="absolute bottom-0 right-0 aspect-[4/3] w-[52%] animate-float-slow overflow-hidden rounded-3xl border-4 border-white shadow-soft">
                <SafeImage src={heroImages.about2} alt="Cultivated field" fallback={heroFallbacks.about2} fill sizes="260px" className="object-cover" />
              </div>
              <div className="absolute -left-3 top-8 rounded-2xl bg-primary px-5 py-4 text-white shadow-glow sm:-left-6">
                <p className="text-3xl font-bold leading-none">
                  <Counter to={12} suffix="+" />
                </p>
                <p className="mt-1 text-[11px] font-medium text-white/80">Years of experience</p>
              </div>
            </div>
          </Reveal>

          {/* text — from RIGHT */}
          <Reveal dir="right">
            <span className="eyebrow">About Us</span>
            <h2 className="h-section mt-5">
              We make buying land <span className="text-gradient">simple and stress-free</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Shri Shyam Property helps farmers, investors and businesses buy land with
              confidence. Refinery Enclave is a 22.035 acre (106,653 sq. yds)
              planned layout with industrial, residential and commercial plots,
              wide roads, a green belt and a community site.
            </p>

            <ul className="mt-6 space-y-3">
              {checks.map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm font-medium text-ink">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-white">
                    <CheckIcon width={14} height={14} />
                  </span>
                  {c}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {aboutPoints.map((a, i) => (
                <Reveal key={a.title} dir={i % 2 === 0 ? "up" : "down"} delay={i * 90}>
                  <div className="group flex h-full gap-4 rounded-2xl border border-mist-200 bg-white p-4 transition duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-soft">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary transition duration-500 group-hover:rotate-6 group-hover:bg-primary group-hover:text-white">
                      <a.icon width={22} height={22} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink">{a.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-soft">{a.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link href="/contact" className="btn-primary">
                Get In Touch <ArrowRight width={16} height={16} />
              </Link>
            </div> */}
          </Reveal>
        </div>

        {/* stats strip */}
        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-3xl bg-navy-gradient shadow-soft lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} dir={i < 2 ? "left" : "right"} delay={i * 90}>
              <div className="relative p-6 text-center text-white sm:p-9">
                <p className="text-2xl font-bold xs:text-3xl sm:text-4xl">
                  <Counter to={s.n} suffix={s.s} />
                </p>
                <p className="mt-1 text-xs font-medium text-white/60 sm:text-sm">{s.l}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= 2b. SITE PLAN ================= */}
      <SitePlan />

      {/* ================= 3. PLOTS ================= */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl">
          <Reveal dir="down" className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Our Plots</span>
            <h2 className="h-section mt-5">
              Explore <span className="text-gradient">available</span> plots
            </h2>
            <p className="mt-4 text-sm text-ink-soft sm:text-base">
              Land blocks taken straight from the approved layout plan, with
              plot numbers, sizes and road widths.
            </p>
          </Reveal>
          <HomeProperties />
        </div>
      </section>

      {/* ================= 4. TESTIMONIALS ================= */}
      <section className="bg-white section-pad">
        <div className="mx-auto max-w-7xl">
          <Reveal dir="up" className="mx-auto mb-12 max-w-2xl text-center">
            <span className="eyebrow">Testimonials</span>
            <h2 className="h-section mt-5">
              What our <span className="text-gradient">clients</span> say
            </h2>
          </Reveal>
          <Testimonials />
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="section-pad">
        <div className="mx-auto max-w-7xl">
          <Reveal dir="down" className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">How it works</span>
            <h2 className="h-section mt-5">
              Buy your land in <span className="text-gradient">3 easy steps</span>
            </h2>
          </Reveal>
          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-emerald-600/40 md:block" />
            {[
              ["01", PlotIcon, "Choose your plot", "Pick a block, plot size and road from the approved layout plan."],
              ["02", KeyIcon, "Visit the site", "Book a free site visit. We show you the exact plot and boundaries."],
              ["03", CheckIcon, "Registry & possession", "We guide you through agreement, registry and handover."],
            ].map(([n, I, t, d]: any, i) => (
              <Reveal key={n} dir={i === 1 ? "up" : i === 0 ? "left" : "right"} delay={i * 100}>
                <div className="group relative h-full rounded-3xl border border-mist-200 bg-white p-7 text-center transition duration-500 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-soft">
                  <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-gradient text-white shadow-glow transition duration-500 group-hover:rotate-6">
                    <I width={30} height={30} />
                    <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-gold text-xs font-extrabold text-ink">
                      {n}
                    </span>
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{t}</h3>
                  <p className="mt-2 text-sm text-ink-soft">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. CTA ================= */}
      <section className="px-5 pb-6 sm:px-8 lg:px-12">
        <Reveal dir="zoom">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] shadow-soft">
            <SafeImage
              src={heroImages.cta}
              alt="Green land at sunset"
              fallback={heroFallbacks.cta}
              fill
              sizes="1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-primary/60" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 animate-blob rounded-full bg-sky/30 blur-3xl" />

            <div className="relative grid items-center gap-8 px-5 py-12 text-white sm:px-12 sm:py-20 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <span className="inline-flex rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur">
                  Ready to buy land?
                </span>
                <h2 className="mt-5 text-2xl font-bold leading-tight xs:text-3xl sm:text-4xl lg:text-5xl">
                  Let&apos;s find your perfect plot today
                </h2>
                <p className="mt-4 max-w-xl text-sm text-white/75 sm:text-base">
                  Email our land expert, book a free site visit or ask for the
                  latest plot availability. We reply within 24 hours.
                </p>
                <p className="mt-3 [overflow-wrap:anywhere] text-sm font-semibold text-white sm:text-base">{SITE.email}</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-2 lg:flex-col lg:items-end">
                <Link href="/contact" className="btn-white lg:w-60">
                  Book a Free Site Visit <ArrowUpRight width={18} height={18} />
                </Link>
                <a
                  href={mailtoLink()}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/15 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/25 active:scale-95 lg:w-60"
                >
                  <MailIcon width={18} height={18} /> Email Us
                </a>
                <Link
                  href="/plots"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-white/10 active:scale-95 lg:w-60"
                >
                  Browse Plots
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ================= 6. FAQ ================= */}
      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-5 lg:gap-16">
          <Reveal dir="left" className="lg:col-span-2">
            <div className="lg:sticky lg:top-32">
              <span className="eyebrow">FAQ</span>
              <h2 className="h-section mt-5">
                Frequently asked <span className="text-gradient">questions</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
                Everything you need to know about buying plots
                at Refinery Enclave. Can&apos;t find your answer? Our team is happy to help.
              </p>

              <div className="mt-8 rounded-2xl bg-navy-gradient p-6 text-white shadow-soft">
                <p className="text-lg font-bold">Still have questions?</p>
                <p className="mt-1 text-sm text-white/70">
                  Send us a message and we will get back quickly.
                </p>
                <Link href="/contact" className="btn-white mt-5 !py-3">
                  Contact Us <ArrowRight width={16} height={16} />
                </Link>
                <p className="mt-4 [overflow-wrap:anywhere] text-xs text-white/60">or email: {SITE.email}</p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-3">
            <Faq items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
