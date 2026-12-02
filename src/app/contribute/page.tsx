import type { Metadata } from "next";
import {
  ArrowUpRight,
  CheckCircle2,
  HardHat,
  HeartHandshake,
  Leaf,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "What We Contribute",
  description:
    "Explore Elitebanga Group's three core CSR pillars: Community (One World Hands), Sustainability & Environment, and Workplace Safety & Wellbeing.",
};

export default function ContributePage() {
  return (
    <>
      <PageHeader
        badge="What We Contribute"
        breadcrumb="CSR & Impact"
        title="Community, Sustainability & Workplace Stewardship"
        description="At Elitebanga Group, enterprise growth is inseparable from lasting social impact. Our contributions are anchored in three dedicated pillars across Bangladesh."
        backgroundImage="/images/hero-community.jpg"
      />

      {/* Pillar 1: Community — Featuring One World Hands (#FFFFFF) */}
      <section
        id="community"
        className="border-b border-slate-200 bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <span className="corporate-badge-gold">Pillar 01 · Community</span>
            <span className="corporate-badge">Flagship CSR Initiative</span>
          </div>

          <div className="rounded-2xl border border-[#C59B27]/40 bg-[#F4F7FA] p-7 shadow-sm sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                    <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[#9A7611] uppercase">
                      Bilingual Social Welfare Platform
                    </p>
                    <h2 className="font-heading text-2xl font-extrabold text-[#0B2240] sm:text-3xl">
                      One World Hands
                    </h2>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-[#334155] sm:text-base text-justify">
                  One World Hands is Elitebanga Group&apos;s flagship bilingual
                  community development and social welfare initiative. Built to
                  connect grassroots needs with transparent, structured support,
                  One World Hands advances community education, seasonal
                  humanitarian relief, youth mentorship, and civic collaboration
                  in both English and Bangla across underserved regions of
                  Bangladesh.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    "Community Education & Literacy Programs",
                    "Transparent Seasonal Relief Distribution",
                    "Youth Mentorship & Skills Development",
                    "Bilingual Civic Engagement (EN / BN)",
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B2240]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#C59B27]"
                        aria-hidden="true"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Official Impact Portal
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-[#0B2240]">
                    Explore Programs &amp; Community Drives
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    Visit the live One World Hands portal to review active
                    community programs, welfare updates, and partner initiatives.
                  </p>
                </div>
                <a
                  href="https://one-world-hands.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B2240] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#102A43]"
                >
                  <span>Visit One World Hands</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillar 2 & Pillar 3: Sustainability & Workplace Safety (#F4F7FA) */}
      <section className="bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Pillar 2: Sustainability & Environment */}
            <div
              id="sustainability"
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                    <Leaf className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="corporate-badge-gold">Pillar 02</span>
                </div>

                <h2 className="mt-5 font-heading text-2xl font-extrabold text-[#0B2240]">
                  Sustainability &amp; Environment
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#334155] text-justify">
                  We actively minimize our operational footprint across all five
                  concerns—prioritizing traceable agricultural procurement for
                  Jomidar, responsible natural-fiber sourcing for Shilpalay,
                  recyclable packaging transitions for Elitebanga Toiletries,
                  and energy-conscious warehouse operations.
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                {[
                  "Direct-from-origin traceable raw-material sourcing",
                  "Progressive reduction of single-use packaging waste",
                  "Energy-efficient warehousing and consolidated logistics",
                ].map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs font-medium text-[#334155]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B27]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pillar 3: Workplace Safety & Wellbeing */}
            <div
              id="safety"
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                    <HardHat className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="corporate-badge-gold">Pillar 03</span>
                </div>

                <h2 className="mt-5 font-heading text-2xl font-extrabold text-[#0B2240]">
                  Workplace Safety &amp; Wellbeing
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#334155] text-justify">
                  Every employee and partner artisan deserves a safe, compliant,
                  and dignified workplace. Elitebanga Group enforces strict
                  occupational health standards across corporate offices,
                  distribution centers, and weaving studios—paired with fair
                  compensation, continuous training, and employee wellbeing
                  support.
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                {[
                  "Zero-compromise occupational safety & compliance audits",
                  "Fair compensation and ethical artisan workshop standards",
                  "Structured career development & employee health support",
                ].map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 text-xs font-medium text-[#334155]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B27]"
                      aria-hidden="true"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
