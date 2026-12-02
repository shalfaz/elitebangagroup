import type { Metadata } from "next";
import {
  ArrowUpRight,
  CheckCircle2,
  HardHat,
  HeartHandshake,
  Leaf,
  Smile,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "What We Contribute",
  description:
    "Discover One World Hands, sustainability initiatives, workplace safety, and employee wellbeing across Elitebanga Group.",
};

const IMPACT_PILLARS = [
  {
    id: "sustainability",
    badge: "Environment",
    title: "Sustainability & Environment",
    description:
      "Minimizing our operational footprint through responsible agricultural procurement, recyclable packaging transitions across Jomidar and Elitebanga Toiletries, and energy-conscious warehouse operations.",
    points: [
      "Traceable raw-material sourcing",
      "Reduced single-use packaging waste",
    ],
    icon: Leaf,
  },
  {
    id: "wellbeing",
    badge: "Workplace Safety",
    title: "Workplace Safety & Compliance",
    description:
      "Maintaining safe, dignified, and compliant workspaces across our corporate offices, distribution hubs, and partner artisan studios—with regular safety training and zero-compromise standards.",
    points: [
      "Zero-compromise occupational safety",
      "Fair compensation & artisan dignity",
    ],
    icon: HardHat,
  },
  {
    id: "employee-wellbeing",
    badge: "People First",
    title: "Employee Wellbeing & Growth",
    description:
      "Investing in our people through structured career progression, digital upskilling on KoriKhata, health awareness programs, and an inclusive merit-based culture.",
    points: [
      "Cross-concern leadership pathways",
      "Inclusive & supportive work culture",
    ],
    icon: Smile,
  },
  {
    id: "community",
    badge: "Community",
    title: "Grassroots Social Welfare",
    description:
      "Directing a dedicated share of group success toward community literacy, youth mentorship, and seasonal relief drives reaching underserved families across Bangladesh.",
    points: [
      "Bilingual educational outreach",
      "Transparent relief distribution",
    ],
    icon: HeartHandshake,
  },
];

export default function ContributePage() {
  return (
    <>
      <PageHeader
        badge="What We Contribute"
        breadcrumb="CSR & Sustainability"
        title="Corporate Social Responsibility & Sustainable Impact"
        description="At Elitebanga Group, enterprise growth is inseparable from community upliftment. Through One World Hands and group-wide ESG governance, we invest in people, safe workplaces, and environmental stewardship."
      />

      <section className="bg-white py-20 sm:py-24 dark:bg-[#090D16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Flagship CSR Highlight: One World Hands */}
          <div
            id="one-world-hands"
            className="rounded-2xl border border-[#C59B27]/35 bg-[#F8FAFC] p-7 sm:p-10 dark:border-amber-500/25 dark:bg-[#111827]"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="corporate-badge-gold">
                    Flagship CSR Initiative
                  </span>
                  <span className="corporate-badge">Bilingual Platform</span>
                </div>

                <h2 className="mt-4 font-heading text-2xl font-extrabold text-[#0B1120] sm:text-3xl dark:text-white">
                  One World Hands
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300 text-justify">
                  One World Hands is Elitebanga Group&apos;s dedicated bilingual
                  community development and social welfare initiative. Built to
                  connect grassroots needs with structured, transparent support,
                  One World Hands advances community education, seasonal
                  humanitarian relief, youth mentorship, and civic collaboration
                  in both English and Bangla.
                </p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
                  {[
                    "Community Education & Literacy",
                    "Transparent Relief Distribution",
                    "Bilingual Civic Engagement",
                  ].map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#C59B27] dark:text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 lg:col-span-4 dark:border-amber-500/20 dark:bg-[#090D16]">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Official Impact Portal
                  </p>
                  <p className="mt-1 font-heading text-base font-bold text-[#0B1120] dark:text-white">
                    Explore Programs &amp; Community Drives
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Visit the live One World Hands portal to review active
                    initiatives, community stories, and partnership ways.
                  </p>
                </div>
                <a
                  href="https://one-world-hands.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1120] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
                >
                  <span>Visit One World Hands</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Symmetrical 2-Column ESG & Wellbeing Pillars */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {IMPACT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.id}
                  id={pillar.id}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs transition-colors hover:border-[#C59B27]/45 dark:border-amber-500/20 dark:bg-[#111827] dark:hover:border-[#D4AF37]/45"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1120] text-[#D4AF37] dark:bg-[#090D16] dark:border dark:border-[#D4AF37]/30">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="corporate-badge">{pillar.badge}</span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-slate-300 text-justify">
                    {pillar.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    {pillar.points.map((pt) => (
                      <span
                        key={pt}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C59B27] dark:bg-[#D4AF37]" />
                        {pt}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
