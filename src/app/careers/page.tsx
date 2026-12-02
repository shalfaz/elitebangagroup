import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Compass,
  MapPin,
  ShieldCheck,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CAREER_ROLES } from "@/data/corporate";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore open roles, corporate culture, and career pathways across Elitebanga Group's five concerns.",
};

const CULTURE_PILLARS = [
  {
    title: "Merit-Driven Advancement",
    description:
      "We recognize ownership, intellectual rigor, and measurable results—offering structured mobility across our five diversified concerns.",
    icon: Award,
  },
  {
    title: "Cross-Vertical Exposure",
    description:
      "Team members gain rare experience spanning FMCG distribution, heritage apparel, global e-commerce, and proprietary enterprise software.",
    icon: Compass,
  },
  {
    title: "Dignified & Safe Workplaces",
    description:
      "We uphold transparent HR practices, workplace safety standards, and respectful collaboration across offices and operational sites.",
    icon: ShieldCheck,
  },
  {
    title: "Purpose-Led Teams",
    description:
      "Every employee contributes not only to commercial excellence, but also to community resilience through One World Hands.",
    icon: Users,
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        badge="Careers at Elitebanga"
        breadcrumb="Careers"
        title="Build Your Career With a Next-Generation Conglomerate"
        description="We welcome ambitious operators, engineers, brand builders, and supply-chain leaders ready to shape Bangladesh's premier heritage-and-technology enterprises."
      />

      {/* Life at Elitebanga & Culture */}
      <section className="border-b border-slate-200/80 bg-white py-20 sm:py-24 dark:border-amber-500/15 dark:bg-[#090D16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="corporate-badge-gold">Life at Elitebanga</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
              Core Culture &amp; People Philosophy
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CULTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 dark:border-amber-500/20 dark:bg-[#111827]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1120] text-[#D4AF37] dark:bg-[#090D16] dark:border dark:border-[#D4AF37]/30">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-slate-300 text-justify">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="bg-[#F8FAFC] py-20 sm:py-24 dark:bg-[#0B101D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="corporate-badge-gold">Open Positions</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
                Current Opportunities
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0B1120] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] sm:self-auto dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
            >
              <span>Submit General Application</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CAREER_ROLES.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-[#C59B27]/50 dark:border-amber-500/20 dark:bg-[#111827] dark:hover:border-[#D4AF37]/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="corporate-badge">{role.department}</span>
                    <span className="corporate-badge-gold shrink-0">
                      {role.type}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#926F12] dark:text-[#D4AF37]">
                    {role.subsidiary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {role.location}
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1120] transition-colors hover:text-[#926F12] dark:text-slate-200 dark:hover:text-[#D4AF37]"
                  >
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Apply via Corporate Desk</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
