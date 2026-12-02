import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Coffee, Sparkles, Stethoscope } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ConcernCardsGrid } from "@/components/ConcernCardsGrid";

export const metadata: Metadata = {
  title: "Our Businesses & Concerns",
  description:
    "Explore Elitebanga Group's operating subsidiaries and upcoming strategic ventures across Food & Beverage, Fashions, Global Trade, Personal Care, Hospitality, and Healthcare.",
};

const UPCOMING_VENTURES = [
  {
    title: "Elitebanga Toiletries Ltd.",
    subtitle: "Personal & Home Care Division",
    description:
      "Developing everyday hygiene, skincare, and household care essentials engineered for nationwide distribution.",
    icon: Sparkles,
  },
  {
    title: "Cafe Dilbar",
    subtitle: "Hospitality & Culinary Venture",
    description:
      "A modern signature cafe and dining concept blending authentic Bangladeshi hospitality with contemporary culinary standards.",
    icon: Coffee,
  },
  {
    title: "Elitebanga Hospital Ltd.",
    subtitle: "Healthcare & Diagnostics",
    description:
      "Long-term institutional healthcare initiative focused on accessible, technology-driven medical and diagnostic services.",
    icon: Stethoscope,
  },
];

export default function BusinessesPage() {
  return (
    <>
      <PageHeader
        badge="Our Businesses & Concerns"
        breadcrumb="Our Businesses"
        title="Diversified Subsidiaries Built on Quality & Trust"
        description="Select any Elitebanga Group operating subsidiary below to explore its corporate overview, operational focus, and flagship brand."
      />

      {/* Active Operating Subsidiaries — Logo-First Interactive Concern Cards */}
      <section className="border-b border-slate-200 bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="corporate-badge-gold">Operating Subsidiaries</span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B2240] sm:text-3xl">
              Select a Concern to View Full Profile
            </h2>
          </div>

          <ConcernCardsGrid />
        </div>
      </section>

      {/* Upcoming & Strategic Ventures */}
      <section className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="corporate-badge-gold">Future Roadmap</span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
              Upcoming &amp; Strategic Ventures
            </h2>
            <p className="mt-2.5 text-sm text-[#334155] sm:text-base">
              Expanding Elitebanga Group&apos;s footprint into personal care,
              hospitality, and healthcare.
            </p>
          </div>

          {/* 3-Column Non-Clickable Informational Cards */}
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {UPCOMING_VENTURES.map((venture) => {
              const Icon = venture.icon;
              return (
                <article
                  key={venture.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F4F7FA] p-7 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="corporate-badge-gold">Upcoming</span>
                    </div>

                    <h3 className="mt-5 font-heading text-lg font-extrabold text-[#0B2240]">
                      {venture.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#9A7611] uppercase">
                      {venture.subtitle}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155] text-justify">
                      {venture.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* B2B Partnership CTA Band */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#F4F7FA] p-8 shadow-sm sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="corporate-badge-gold">
                B2B &amp; Strategic Partnerships
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B2240] sm:text-3xl">
                Interested in Distributing or Partnering With Our Concerns?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                Connect directly with our corporate commercial desk to explore
                regional distribution for Jomidar, retail partnerships with
                Shilpalay, or cross-border trade with Looklify.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0B2240] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#102A43]"
            >
              <span>Contact Corporate Desk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
