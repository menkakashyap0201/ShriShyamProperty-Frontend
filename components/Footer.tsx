import Link from "next/link";
import Reveal from "./Reveal";
import Logo from "./Logo";
import { SITE, mailtoLink, whatsappLink } from "@/lib/site";
import {
  ArrowRight,
  CheckIcon,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TwitterIcon,
} from "./Icons";

/** WhatsApp logo (inline SVG, inherits text colour) */
const WhatsAppIcon = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

const quickLinks: [string, string][] = [
  ["Home", "/"],
  ["All Plots", "/plots"],
  ["Contact", "/contact"],
  ["Site Visit", "/contact"],
];

/** Plot-type shortcuts — open /plots with that filter already selected */
const plotTypes: [string, string][] = [
  ["Industrial", "/plots?tab=Industrial"],
  ["Residential", "/plots?tab=Residential"],
  ["Commercial", "/plots?tab=Commercial"],
];

const trust = ["Clear title", "Wide roads", "Free site visit"];

const socials = [
  { Icon: FacebookIcon, label: "Facebook", hover: "hover:bg-[#1877F2]" },
  { Icon: InstagramIcon, label: "Instagram", hover: "hover:bg-[#E1306C]" },
  { Icon: TwitterIcon, label: "X / Twitter", hover: "hover:bg-sky" },
];

const heading =
  "mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 sm:mb-5 sm:text-sm";

export default function Footer() {
  const wa = whatsappLink();

  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      {/* glowing top edge + soft blobs + dotted texture */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky to-transparent" />
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-blob rounded-full bg-primary/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 animate-blob rounded-full bg-sky/20 blur-3xl [animation-delay:-5s]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }}
      />
      {/* big faint brand watermark */}
      <p
        aria-hidden
        className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 select-none whitespace-nowrap text-[12.5vw] font-extrabold leading-none tracking-tight text-white/[0.04] sm:text-[11vw] lg:text-[9rem]"
      >
        SHRI SHYAM
      </p>

      <div className="relative mx-auto max-w-7xl px-4 pb-6 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-12 lg:gap-8">
          {/* ───────── Brand card ───────── */}
          <Reveal dir="up" className="sm:col-span-2 lg:col-span-5">
            <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur sm:p-7">
              <Logo light />
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
                We help people buy industrial, residential and commercial land at
                Refinery Enclave with honest pricing and expert guidance. Visit us online at{" "}
                <span className="font-semibold text-white/85">{SITE.domain}</span>.
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {trust.map((t) => (
                  <li
                    key={t}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/80"
                  >
                    <CheckIcon width={13} height={13} className="text-leaf" /> {t}
                  </li>
                ))}
              </ul>

              {/* Main actions — side by side on phones too */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={mailtoLink()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-3 py-3 text-xs font-semibold text-navy transition duration-300 hover:-translate-y-0.5 active:scale-95 xs:text-sm"
                >
                  <MailIcon width={16} height={16} /> Email Us
                </a>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-3 py-3 text-xs font-semibold text-white shadow-lg shadow-[#25D366]/25 transition duration-300 hover:-translate-y-0.5 active:scale-95 xs:text-sm"
                >
                  <WhatsAppIcon width={18} height={18} /> WhatsApp
                </a>
              </div>

              {/* Social icons — WhatsApp first */}
              <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="mr-1 text-[11px] font-semibold uppercase tracking-widest text-white/40">
                  Follow
                </span>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
                  className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition duration-300 hover:-translate-y-1 hover:scale-105 active:scale-90"
                >
                  <WhatsAppIcon width={22} height={22} />
                </a>
                {socials.map(({ Icon, label, hover }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className={`grid h-11 w-11 place-items-center rounded-full bg-white/10 transition duration-300 hover:-translate-y-1 active:scale-90 ${hover}`}
                  >
                    <Icon width={18} height={18} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ───────── Explore (quick links + plot types) ───────── */}
          <Reveal dir="up" delay={120} className="lg:col-span-3">
            <h4 className={heading}>
              <span className="h-0.5 w-6 rounded-full bg-sky" /> Quick links
            </h4>
            {/* 2 x 2 grid on phones (short), single column on laptop */}
            <ul className="grid grid-cols-2 gap-2.5 text-sm lg:grid-cols-1">
              {quickLinks.map(([l, h]) => (
                <li key={l}>
                  <Link
                    href={h}
                    className="group flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white/85 transition duration-300 hover:border-sky/40 hover:bg-white/10 hover:text-white active:scale-[0.98]"
                  >
                    {l}
                    <ArrowRight
                      width={15}
                      height={15}
                      className="shrink-0 text-sky transition duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <h4 className={`${heading} mt-7`}>
              <span className="h-0.5 w-6 rounded-full bg-leaf" /> Browse plots
            </h4>
            <ul className="flex flex-wrap gap-2">
              {plotTypes.map(([l, h]) => (
                <li key={l}>
                  <Link
                    href={h}
                    className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition duration-300 hover:border-leaf hover:bg-leaf/20 hover:text-white active:scale-95"
                  >
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* ───────── Contact ───────── */}
          <Reveal dir="up" delay={200} className="lg:col-span-4">
            <h4 className={heading}>
              <span className="h-0.5 w-6 rounded-full bg-sky" /> Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/85">
              <li>
                <a
                  href={mailtoLink()}
                  className="group flex items-center gap-3 rounded-2xl bg-white/10 p-3 transition duration-300 hover:bg-primary-400 active:scale-[0.99]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-sky transition group-hover:bg-white group-hover:text-primary">
                    <MailIcon width={18} height={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-white/50">
                      Email
                    </span>
                    <span className="block text-[12px] font-semibold [overflow-wrap:anywhere] min-[360px]:text-[13px] lg:text-sm">
                      {SITE.email}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl bg-[#25D366]/15 p-3 transition duration-300 hover:bg-[#25D366]/30 active:scale-[0.99]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25D366] text-white">
                    <WhatsAppIcon width={20} height={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-widest text-white/50">
                      WhatsApp
                    </span>
                    <span className="block font-semibold">Chat with us</span>
                  </span>
                </a>
              </li>
              {/* FUTURE PHONE: SITE.phone bharte hi ye automatically dikhega */}
              {SITE.hasPhone && (
                <li>
                  <a
                    href={`tel:${SITE.phoneTel}`}
                    className="flex items-center gap-3 rounded-2xl bg-white/5 p-3 transition hover:bg-white/10"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/15 text-sky">
                      <PhoneIcon width={18} height={18} />
                    </span>
                    <span className="font-semibold">{SITE.phone}</span>
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                <PinIcon width={16} height={16} className="mt-0.5 shrink-0 text-sky" />
                <span className="text-white/75">{SITE.address}</span>
              </li>
              <li className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                <ClockIcon width={16} height={16} className="mt-0.5 shrink-0 text-sky" />
                <span className="text-white/75">{SITE.hours}</span>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* ───────── Bottom bar ───────── */}
        <div className="pb-mobile-bar mt-10 sm:mt-12">
          <div className="flex flex-col items-center justify-between gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.06] px-5 py-4 text-center text-xs text-white/50 backdrop-blur sm:flex-row sm:rounded-full sm:py-3 sm:pl-7 sm:pr-3 sm:text-left">
            <p className="leading-relaxed">
              © {new Date().getFullYear()} {SITE.name} · {SITE.domain}. All rights reserved.
            </p>
            <a
              href="#"
              aria-label="Back to top"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white/10 py-1.5 pl-4 pr-1.5 text-white/80 transition duration-300 hover:bg-white/15 hover:text-white active:scale-95"
            >
              Back to top
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-gradient text-white transition duration-300 group-hover:-translate-y-0.5">
                <ArrowRight width={15} height={15} className="-rotate-90" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}