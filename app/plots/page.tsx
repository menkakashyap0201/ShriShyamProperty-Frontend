import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PortfolioClient from "@/components/PortfolioClient";
import Reveal from "@/components/Reveal";
import { ArrowUpRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "All Plots — Shri Shyam Property",
  description: "Browse every industrial, residential and commercial plot at Refinery Enclave.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        title="All Plots"
        crumb="All Plots"
        subtitle="Open land blocks from the approved layout — filter by industrial, residential or commercial."
      />

      <section className="px-5 py-12 sm:px-8 md:py-16 lg:px-12">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl rounded-2xl bg-white p-10 text-center text-sm text-ink-muted shadow-card">
              Loading plots…
            </div>
          }
        >
          <PortfolioClient />
        </Suspense>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:px-12">
        <Reveal dir="zoom">
          <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 overflow-hidden rounded-3xl bg-navy-gradient px-6 py-10 text-center text-white shadow-soft sm:px-12 md:flex-row md:text-left">
            <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 animate-blob rounded-full bg-sky/30 blur-3xl" />
            <div className="relative">
              <h2 className="text-2xl font-bold sm:text-3xl">Need a specific plot number?</h2>
              <p className="mt-2 text-sm text-white/70">
                Tell us the size and road you want and our land expert will find the best plot for you.
              </p>
            </div>
            <Link href="/contact" className="btn-white relative shrink-0">
              Talk to an Expert <ArrowUpRight width={18} height={18} />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
