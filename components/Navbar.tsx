"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, CloseIcon, MailIcon, MenuIcon, PhoneIcon } from "./Icons";
import Logo from "./Logo";
import ScrollProgress from "./ScrollProgress";
import { SITE, mailtoLink } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/plots", label: "All Plots" },
  { href: "/contact", label: "Contact Us" },
];

/**
 * Floating rounded "pill" navbar.
 *  - Left & right gap is always equal (same px on both sides, on every screen size)
 *  - Desktop: logo (left) · links (exact centre) · email (right)  → 3 equal columns
 *  - Tablet : logo · links · round email button
 *  - Phone  : logo · menu button, with a rounded drawer that opens below
 *  - Hover effect is REVERSED: underline is visible by default and slides away on hover;
 *    the email pill is filled by default and turns light on hover.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // lock page scroll while the phone menu is open + close on Esc / when rotating to a wide screen
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      {/* Outer wrapper only gives the floating gap — SAME value left & right (px-3 / sm:px-6 / lg:px-8) */}
      <header className="hero-top pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-[calc(env(safe-area-inset-top,0px)+0.5rem)] sm:px-6 sm:pt-[calc(env(safe-area-inset-top,0px)+0.75rem)] lg:px-8">
        <nav
          className={`pointer-events-auto relative mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-hidden rounded-full border px-2.5 py-2 transition-all duration-500 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-4 md:px-3 ${
            scrolled
              ? "border-primary/10 bg-white/85 shadow-soft backdrop-blur-xl"
              : "border-white/70 bg-white/95 shadow-card backdrop-blur-md"
          }`}
        >
          {/* LEFT — logo */}
          <div className="flex min-w-0 items-center justify-start pl-1">
            <Logo />
          </div>

          {/* CENTRE — links (md and up) */}
          <ul className="hidden items-center gap-1 rounded-full bg-mist-100/80 p-1 md:flex">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`group relative block rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                      active
                        ? "bg-brand-gradient text-white shadow-glow"
                        : "text-primary hover:text-ink"
                    }`}
                  >
                    {l.label}
                    {/* reversed hover: line is shown by default, slides away to the right on hover */}
                    {!active && (
                      <span className="absolute inset-x-5 bottom-1.5 h-0.5 origin-right scale-x-100 rounded-full bg-primary transition-transform duration-500 ease-out group-hover:scale-x-0" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* RIGHT — email / actions */}
          <div className="flex items-center justify-end gap-2">
            {/* lg+: full email pill. Reversed hover: filled by default → light on hover */}
            <a
              href={mailtoLink()}
              className="hidden items-center gap-2 rounded-full border border-primary bg-primary px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition-all duration-300 hover:bg-primary-50 hover:text-primary lg:flex"
            >
              <MailIcon width={15} height={15} />
              <span className="max-w-[17rem] truncate">{SITE.email}</span>
            </a>

            {/* FUTURE PHONE: SITE.phone bharte hi ye automatically dikhega */}
            {SITE.hasPhone && (
              <a
                href={`tel:${SITE.phoneTel}`}
                className="hidden items-center gap-2 rounded-full bg-primary-50 px-4 py-2.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white xl:flex"
              >
                <PhoneIcon width={15} height={15} /> {SITE.phone}
              </a>
            )}

            {/* md–lg (tablet): round email icon button */}
            <a
              href={mailtoLink()}
              aria-label={`Email ${SITE.email}`}
              className="hidden h-11 w-11 place-items-center rounded-full border border-primary bg-primary text-white shadow-glow transition-all duration-300 hover:bg-primary-50 hover:text-primary md:grid lg:hidden"
            >
              <MailIcon width={18} height={18} />
            </a>

            {/* sm (large phone / small tablet): quick CTA next to the menu button */}
            <Link
              href="/contact"
              className="btn-primary hidden !rounded-full !px-5 !py-2.5 sm:inline-flex md:hidden"
            >
              Book a Site Visit
            </Link>

            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-50 text-primary transition active:scale-90 md:hidden"
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

          <ScrollProgress />
        </nav>
      </header>

      {/* Mobile backdrop — tap anywhere outside the menu to close */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[45] bg-navy/50 backdrop-blur-sm transition-opacity duration-500 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile drawer — rounded, same side gap as the header, scrolls on tiny / landscape screens */}
      <div
        className={`fixed inset-x-3 top-[calc(env(safe-area-inset-top,0px)+4.5rem)] z-50 max-h-[calc(100vh-env(safe-area-inset-top,0px)-5.5rem)] max-h-[calc(100dvh-env(safe-area-inset-top,0px)-5.5rem)] overflow-y-auto overscroll-contain rounded-[2rem] border border-primary/10 bg-white p-3.5 shadow-soft transition-all duration-500 sm:inset-x-auto sm:right-6 sm:top-[calc(env(safe-area-inset-top,0px)+5rem)] sm:w-[24rem] md:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-6 opacity-0"
        }`}
      >
        <ul className="space-y-2">
          {links.map((l, i) => {
            const active = pathname === l.href;
            return (
              <li
                key={l.href}
                style={{ transitionDelay: open ? `${i * 70}ms` : "0ms" }}
                className={`transition-all duration-500 ${
                  open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"
                }`}
              >
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-full px-5 py-3.5 text-sm font-semibold transition active:scale-[0.98] ${
                    active ? "bg-brand-gradient text-white shadow-glow" : "bg-mist-100 text-ink"
                  }`}
                >
                  {l.label}
                  <ArrowRight width={16} height={16} className={active ? "text-white" : "text-primary"} />
                </Link>
              </li>
            );
          })}
        </ul>

        <a
          href={mailtoLink()}
          className="mt-3 flex items-center gap-3 rounded-[1.6rem] bg-primary-50 p-3 text-xs font-semibold text-primary"
        >
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary text-white">
            <MailIcon width={18} height={18} />
          </span>
          <span className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
              Email us
            </span>
            <span className="block text-[12.5px] [overflow-wrap:anywhere] min-[380px]:text-[13px]">
              {SITE.email}
            </span>
          </span>
        </a>

        {/* FUTURE PHONE: SITE.phone bharte hi ye automatically dikhega */}
        {SITE.hasPhone && (
          <a
            href={`tel:${SITE.phoneTel}`}
            className="mt-2 flex items-center gap-2 px-3 py-2 text-xs font-medium text-ink-soft"
          >
            <PhoneIcon width={15} height={15} className="text-primary" /> {SITE.phone}
          </a>
        )}

        <Link href="/contact" className="btn-primary mt-3 w-full !rounded-full">
          Book a Site Visit
        </Link>
      </div>
    </>
  );
}