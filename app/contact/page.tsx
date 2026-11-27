import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { faqs } from "@/lib/data";
import { SITE, mailtoLink } from "@/lib/site";
import CopyEmail from "@/components/CopyEmail";

export const metadata: Metadata = {
  title: "Contact — Shri Shyam Property",
  description: "Get in touch with our land experts and book a site visit at Refinery Enclave.",
};

/*
  FUTURE PHONE: as soon as SITE.phone (lib/site.ts) is filled in, the "Call us" card below is added automatically.
*/
const info = [
  ...(SITE.hasPhone ? [{ icon: PhoneIcon, title: "Call us", text: SITE.phone }] : []),
  { icon: PinIcon, title: "Office", text: SITE.address },
  { icon: ClockIcon, title: "Working hours", text: SITE.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        crumb="Contact"
        subtitle="Have a question or want to book a site visit? Send us a message and we will reply shortly."
      />

      <section className="px-5 py-12 sm:px-8 md:py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-5">
          {/* info — from LEFT */}
          <div className="space-y-4 lg:col-span-2">
            <Reveal dir="left">
              <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-6 text-white shadow-soft sm:p-7">
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 animate-blob rounded-full bg-white/20 blur-3xl" />
                <div className="pointer-events-none absolute inset-3 rounded-[1.3rem] border-2 border-dashed border-white/25" />
                <span className="relative grid h-14 w-14 animate-float-slow place-items-center rounded-2xl bg-white text-primary shadow-glow">
                  <MailIcon width={26} height={26} />
                </span>
                <p className="relative mt-4 text-[11px] font-semibold uppercase tracking-widest text-white/70">
                  Email us anytime
                </p>
                <a
                  href={mailtoLink()}
                  className="relative mt-1 block text-base font-bold leading-snug [overflow-wrap:anywhere] xs:text-lg underline-offset-4 hover:underline sm:text-xl"
                >
                  {SITE.email}
                </a>
                <p className="relative mt-2 text-xs text-white/75">
                  Plot details, price list or a site visit — we reply within 24 hours.
                </p>
                <div className="relative mt-5 flex flex-col gap-2.5 xs:flex-row">
                  <a href={mailtoLink()} className="btn-white !px-5 !py-3 xs:flex-1">
                    Send Email
                  </a>
                  <CopyEmail />
                </div>
              </div>
            </Reveal>

            {info.map((i, idx) => (
              <Reveal key={i.title} dir="left" delay={idx * 100}>
                <div className="group card flex items-center gap-4 p-4 transition sm:p-5 duration-500 hover:translate-x-2 hover:shadow-soft">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary transition duration-500 group-hover:rotate-6 group-hover:bg-primary group-hover:text-white">
                    <i.icon width={24} height={24} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-ink-muted">
                      {i.title}
                    </p>
                    <p className="mt-0.5 break-words text-sm font-semibold text-ink">{i.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal dir="up" delay={450}>
              <div className="relative overflow-hidden rounded-2xl bg-navy-gradient p-6 text-white shadow-soft">
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 animate-blob rounded-full bg-sky/30 blur-3xl" />
                <p className="relative text-lg font-bold">Want a site visit?</p>
                <p className="relative mt-2 text-sm text-white/70">
                  Fill in the form or send us an email — mention the plot number and your preferred date, and we will take care of the rest.
                </p>
                {/*
                  FUTURE WHATSAPP: after adding a phone number, uncomment this button:
                  {SITE.hasPhone && (
                    <a href={`https://wa.me/${SITE.phoneTel.replace("+", "")}`} target="_blank" rel="noreferrer" className="btn-white relative mt-5 !py-3">
                      Chat on WhatsApp
                    </a>
                  )}
                */}
              </div>
            </Reveal>
          </div>

          {/* form — from RIGHT */}
          <Reveal dir="right" className="lg:col-span-3">
            <div className="card p-5 sm:p-10">
              <h2 className="text-2xl font-bold text-ink">Send us a message</h2>
              <p className="mb-8 mt-1 text-sm text-ink-muted">We usually reply within 24 hours.</p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* visit card */}
      <section className="px-5 pb-16 sm:px-8 lg:px-12">
        <Reveal dir="zoom">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-navy-gradient p-8 text-white shadow-soft sm:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 animate-blob rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-4 rounded-[1.6rem] border-2 border-dashed border-white/20" />
            <div className="relative grid items-center gap-8 md:grid-cols-3">
              <div className="md:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/60">Visit our site</p>
                <h2 className="mt-2 text-2xl font-bold sm:text-4xl">See your plot with your own eyes</h2>
                <p className="mt-3 max-w-xl text-sm text-white/70">
                  Book a free site visit at {SITE.project}. Our office is at {SITE.address}. Our team will walk you through the layout,
                  roads, boundaries and available plots. Website: {SITE.domain}
                </p>
              </div>
              <div className="grid gap-3 text-sm font-semibold">
                {["Free site visit", "No hidden charges", "Registry support"].map((t) => (
                  <span key={t} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 backdrop-blur">
                    <span className="grid h-6 w-6 place-items-center rounded-full bg-gold text-ink">✓</span>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* faq */}
      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl">
          <Reveal dir="down" className="mb-10 text-center">
            <span className="eyebrow">FAQ</span>
            <h2 className="h-section mt-5">Quick answers</h2>
          </Reveal>
          <Faq items={faqs.slice(0, 4)} />
        </div>
      </section>
    </>
  );
}