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

      {/* Life at Elitebanga & Culture (#FFFFFF) */}
      <section className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="corporate-badge-gold">Life at Elitebanga</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
              Core Culture &amp; People Philosophy
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CULTURE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-7 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B2240]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#334155] text-justify">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions (#F4F7FA) */}
      <section className="bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="corporate-badge-gold">Open Positions</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                Current Opportunities
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0B2240] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#102A43] sm:self-auto"
            >
              <span>Submit General Application</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CAREER_ROLES.map((role) => (
              <div
                key={role.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="corporate-badge">{role.department}</span>
                    <span className="corporate-badge-gold shrink-0">
                      {role.type}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2240]">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#9A7611]">
                    {role.subsidiary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {role.location}
                  </span>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2240] transition-colors hover:text-[#C59B27]"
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
