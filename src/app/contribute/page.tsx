import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  HardHat,
  HeartHandshake,
  Leaf,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import {
  ScrollSpySidebar,
  type ScrollSpyItem,
} from "@/components/ScrollSpySidebar";

export const metadata: Metadata = {
  title: "What We Contribute",
  description:
    "Explore Elitebanga Group's three core CSR pillars: Community (One World Hands), Sustainability & Environment, and Workplace Safety & Wellbeing.",
};

const CONTRIBUTE_NAV_ITEMS: ScrollSpyItem[] = [
  { id: "community", number: "01", label: "Community — One World Hands" },
  { id: "sustainability", number: "02", label: "Sustainability & Environment" },
  { id: "safety", number: "03", label: "Workplace Safety & Wellbeing" },
];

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

      <section className="bg-[#F4F7FA]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Sticky Scroll-Spy Sidebar */}
          <ScrollSpySidebar
            title="What We Contribute"
            items={CONTRIBUTE_NAV_ITEMS}
          />

          {/* Right Content Sections */}
          <div className="space-y-16 lg:col-span-9">
            {/* 01 — Community: One World Hands */}
            <article
              id="community"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="corporate-badge-gold">01 · Community</span>
                <span className="corporate-badge">Flagship CSR Initiative</span>
              </div>

              <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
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

                  <p className="mt-5 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                    One World Hands is Elitebanga Group&apos;s flagship
                    bilingual community development and social welfare
                    initiative. Built to connect grassroots needs with
                    transparent, structured support, One World Hands advances
                    community education, seasonal humanitarian relief, youth
                    mentorship, and civic collaboration in both English and
                    Bangla across underserved regions of Bangladesh.
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      "Community Education & Literacy Programs",
                      "Transparent Seasonal Relief Distribution",
                      "Youth Mentorship & Skills Development",
                      "Bilingual Civic Engagement (EN / BN)",
                    ].map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs font-semibold text-[#0B2240]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C59B27]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* One World Hands Ocean Blue Brand Box & Portal CTA */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#0284C7] bg-gradient-to-br from-[#0077B6] to-[#0284C7] p-6 text-white shadow-sm lg:col-span-5">
                  <div className="flex h-24 items-center justify-center">
                    <Image
                      src="/logos/ebg_community_owh_logo.png"
                      alt="One World Hands Logo"
                      width={200}
                      height={90}
                      unoptimized
                      className="h-20 w-auto object-contain"
                    />
                  </div>
                  <div className="mt-4 border-t border-white/20 pt-4 text-center">
                    <p className="text-[11px] font-bold tracking-widest text-white/90 uppercase">
                      Official Impact Portal
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/85">
                      Review active community drives, welfare updates, and
                      volunteer initiatives.
                    </p>
                    <a
                      href="https://one-world-hands.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-bold text-[#0B2240] transition-colors hover:bg-[#F4F7FA]"
                    >
                      <span>Visit One World Hands</span>
                      <ArrowUpRight className="h-4 w-4 text-[#0077B6]" />
                    </a>
                  </div>
                </div>
              </div>
            </article>

            {/* 02 — Sustainability & Environment */}
            <article
              id="sustainability"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="corporate-badge-gold">
                  02 · Sustainability &amp; Environment
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                  <Leaf className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                Responsible Sourcing &amp; Environmental Stewardship
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                We actively minimize our operational footprint across every
                Elitebanga Group subsidiary—prioritizing traceable agricultural
                procurement for Jomidar, responsible natural-fiber sourcing for
                Shilpalay, progressive reduction of single-use plastics, and
                energy-conscious warehouse and logistics operations.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Traceable Procurement",
                    desc: "Direct-from-origin agricultural and textile sourcing supporting responsible growers.",
                  },
                  {
                    title: "Smarter Packaging",
                    desc: "Transitioning toward recyclable, food-safe, and minimal-waste packaging formats.",
                  },
                  {
                    title: "Efficient Logistics",
                    desc: "Consolidated regional distribution and energy-conscious storage operations.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5"
                  >
                    <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* 03 — Workplace Safety & Wellbeing */}
            <article
              id="safety"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="corporate-badge-gold">
                  03 · Workplace Safety &amp; Wellbeing
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                  <HardHat className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                Dignified Workplaces, Safety &amp; People First
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                Every employee and partner artisan deserves a safe, compliant,
                and dignified workplace. Elitebanga Group enforces strict
                occupational health standards across corporate offices,
                distribution centers, and partner weaving studios—paired with
                fair compensation, continuous training, and employee wellbeing
                support.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Occupational Safety",
                    desc: "Zero-compromise safety standards and regular compliance inspections across all facilities.",
                  },
                  {
                    title: "Artisan Dignity",
                    desc: "Fair compensation and safe workshop conditions for our traditional weaving partners.",
                  },
                  {
                    title: "Career & Health Support",
                    desc: "Structured professional development, inclusive policies, and employee wellness programs.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5"
                  >
                    <h3 className="font-heading text-sm font-bold text-[#0B2240]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
