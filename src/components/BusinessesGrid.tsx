"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  X,
} from "lucide-react";
import { BUSINESS_CONCERNS, type BusinessConcern } from "@/data/corporate";
import { SubsidiaryLogo } from "./BrandLogo";

export function BusinessesGrid() {
  const [selectedConcern, setSelectedConcern] =
    useState<BusinessConcern | null>(null);

  return (
    <section className="bg-white py-20 sm:py-24 dark:bg-[#090D16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Symmetrical 2-Column Showcase Grid */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {BUSINESS_CONCERNS.map((concern, index) => (
            <article
              key={concern.id}
              id={concern.id}
              className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 shadow-xs transition-all duration-200 hover:border-[#C59B27]/55 hover:shadow-md dark:border-amber-500/20 dark:bg-[#111827] dark:hover:border-[#D4AF37]/50 ${
                index === BUSINESS_CONCERNS.length - 1 ? "md:col-span-2" : ""
              }`}
            >
              <div>
                {/* Top Header: Subsidiary Logo + Names + Uniform Badge */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <SubsidiaryLogo
                      src={concern.logoSrc}
                      alt={concern.companyName}
                      monogram={concern.monogram}
                      size="lg"
                    />
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        {concern.companyName}
                      </p>
                      <h2 className="mt-0.5 font-heading text-xl font-extrabold text-[#0B1120] sm:text-2xl dark:text-white">
                        {concern.flagshipBrand}
                        {concern.bengaliName && (
                          <span className="ml-2 text-base font-semibold text-slate-500 dark:text-slate-400">
                            ({concern.bengaliName})
                          </span>
                        )}
                      </h2>
                    </div>
                  </div>

                  <span className="corporate-badge-gold shrink-0">
                    {concern.categoryBadge}
                  </span>
                </div>

                {/* Tagline & Description */}
                <p className="mt-5 font-heading text-sm font-semibold text-[#926F12] dark:text-[#D4AF37]">
                  {concern.tagline}
                </p>
                <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-slate-300 text-justify">
                  {concern.shortDescription}
                </p>

                {/* Focus Areas */}
                <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Core Capabilities &amp; Focus
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {concern.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2 text-xs leading-snug text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B27] dark:text-[#D4AF37]"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer: Metrics & Action CTA */}
              <div className="mt-7 flex flex-col gap-4 border-t border-slate-200/80 pt-5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
                <div className="flex items-center gap-6">
                  {concern.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        {m.label}
                      </p>
                      <p className="text-xs font-bold text-[#0B1120] dark:text-white">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedConcern(concern)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1120] transition-colors hover:border-[#C59B27] hover:text-[#926F12] dark:border-amber-500/25 dark:bg-[#090D16] dark:text-slate-200 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                  >
                    <span>Executive Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {concern.isExternal && concern.href && (
                    <a
                      href={concern.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B1120] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
                    >
                      <span>{concern.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Executive Profile Modal */}
      {selectedConcern && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="concern-modal-title"
          onClick={() => setSelectedConcern(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-amber-500/25 dark:bg-[#111827]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <SubsidiaryLogo
                  src={selectedConcern.logoSrc}
                  alt={selectedConcern.companyName}
                  monogram={selectedConcern.monogram}
                  size="md"
                />
                <div>
                  <span className="corporate-badge-gold">
                    {selectedConcern.categoryBadge}
                  </span>
                  <h3
                    id="concern-modal-title"
                    className="mt-2 font-heading text-xl font-extrabold text-[#0B1120] sm:text-2xl dark:text-white"
                  >
                    {selectedConcern.companyName}
                  </h3>
                  <p className="text-xs font-semibold text-[#926F12] dark:text-[#D4AF37]">
                    Flagship: {selectedConcern.flagshipBrand}
                    {selectedConcern.bengaliName
                      ? ` (${selectedConcern.bengaliName})`
                      : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedConcern(null)}
                aria-label="Close modal"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-[#0B1120] dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300 text-justify">
              {selectedConcern.extendedOverview}
            </p>

            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 dark:border-amber-500/15 dark:bg-[#090D16]">
              <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Direct Division Desk
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0B1120] dark:text-white">
                {selectedConcern.contactEmail}
              </p>
            </div>

            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setSelectedConcern(null)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Close
              </button>
              <Link
                href="/contact"
                onClick={() => setSelectedConcern(null)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0B1120] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
              >
                <span>Inquire About Partnership</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
