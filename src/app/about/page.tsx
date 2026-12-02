import type { Metadata } from "next";
import {
  Compass,
  Cpu,
  Eye,
  Globe2,
  Landmark,
  Layers,
  Shield,
  Target,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { LEADERSHIP_PROFILES, MILESTONES } from "@/data/corporate";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Elitebanga Group's corporate story, vision, mission, core values, executive leadership, and milestones.",
};

const CORE_VALUES = [
  {
    title: "Institutional Integrity",
    description:
      "Transparent financial reporting, ethical sourcing, and accountable corporate governance across every subsidiary.",
    icon: Shield,
  },
  {
    title: "Heritage Stewardship",
    description:
      "Preserving authentic Bangladeshi culinary and textile traditions while elevating them to modern quality benchmarks.",
    icon: Landmark,
  },
  {
    title: "Operational Precision",
    description:
      "Data-driven supply chains and real-time multi-tenant ledger visibility powered by KoriKhata.",
    icon: Cpu,
  },
  {
    title: "Shared Prosperity",
    description:
      "Creating sustainable livelihoods for farmers, weavers, employees, and partner communities nationwide.",
    icon: Users,
  },
];

const CORE_FOCUS = [
  {
    badge: "Focus 01",
    title: "Heritage-to-Market Brand Building",
    description:
      "Transforming culturally rooted Bangladeshi categories—traditional food staples, everyday personal care, and handcrafted Panjabis—into trusted national and diaspora brands.",
    icon: Layers,
  },
  {
    badge: "Focus 02",
    title: "Cross-Border Trade Infrastructure",
    description:
      "Expanding Bangladesh's commercial connectivity through Looklify's modern international sourcing, e-commerce merchandising, and fulfillment workflows.",
    icon: Globe2,
  },
  {
    badge: "Focus 03",
    title: "Proprietary Enterprise Digitization",
    description:
      "Running 100% of subsidiary accounting, treasury, and inventory control on KoriKhata (কড়িখাঁটি) for institutional speed and audit readiness.",
    icon: Cpu,
  },
  {
    badge: "Focus 04",
    title: "Measurable Social & Environmental Impact",
    description:
      "Embedding community upliftment via One World Hands alongside responsible packaging, artisan welfare, and safe workplaces across all concerns.",
    icon: Compass,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="About Elitebanga Group"
        breadcrumb="About Us"
        title="Bridging Local Heritage with Global Enterprise"
        description="Elitebanga Group is a diversified Bangladeshi conglomerate established to build generational enterprises anchored in operational discipline, proprietary technology, and community stewardship."
      />

      {/* Who We Are & Vision/Mission */}
      <section
        id="who-we-are"
        className="border-b border-slate-200/80 bg-white py-20 sm:py-24 dark:border-amber-500/15 dark:bg-[#090D16]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Left: Justified Corporate Story */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9 dark:border-amber-500/20 dark:bg-[#111827]">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#C59B27] dark:bg-[#D4AF37]" />
                  <h2 className="font-heading text-xl font-bold text-[#0B1120] dark:text-white">
                    Corporate Story &amp; Conglomerate Ethos
                  </h2>
                </div>

                <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-[15px] dark:text-slate-300 text-justify">
                  <p>
                    Elitebanga Group was founded in Dhaka with a clear
                    institutional mandate: to build enduring Bangladeshi
                    enterprises that honor local heritage while competing at
                    modern global standards. Serving as a strategic holding and
                    operational hub, the Group connects five specialized
                    concerns across consumer staples, artisanal apparel,
                    personal care, cross-border trade, and proprietary
                    financial software.
                  </p>
                  <p>
                    Rather than operating fragmented ventures, Elitebanga Group
                    compounds capability across its ecosystem. Supply chains
                    cultivated for{" "}
                    <strong className="font-semibold text-[#0B1120] dark:text-white">
                      Jomidar
                    </strong>
                    ,{" "}
                    <strong className="font-semibold text-[#0B1120] dark:text-white">
                      Shilpalay
                    </strong>
                    , and{" "}
                    <strong className="font-semibold text-[#0B1120] dark:text-white">
                      Elitebanga Toiletries Ltd.
                    </strong>{" "}
                    leverage the commercial agility of{" "}
                    <strong className="font-semibold text-[#0B1120] dark:text-white">
                      Looklify
                    </strong>{" "}
                    and the unified financial governance of our in-house
                    multi-tenant ERP,{" "}
                    <strong className="font-semibold text-[#0B1120] dark:text-white">
                      KoriKhata (কড়িখাঁটি)
                    </strong>
                    .
                  </p>
                  <p>
                    Every commercial milestone is paired with a long-term
                    commitment to social upliftment through{" "}
                    <strong className="font-semibold text-[#0B1120] dark:text-white">
                      One World Hands
                    </strong>
                    , ensuring our growth creates dignified livelihoods,
                    transparent B2B partnerships, and resilient communities
                    nationwide.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Governance Model
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold text-[#0B1120] dark:text-white">
                    Centralized Treasury &amp; Audit
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Partner Promise
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold text-[#0B1120] dark:text-white">
                    Generational B2B Reliability
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Vision, Mission & Values */}
            <div id="vision-mission" className="flex flex-col gap-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-amber-500/20 dark:bg-[#111827]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1120] text-[#D4AF37] dark:bg-[#090D16] dark:border dark:border-[#D4AF37]/30">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                    Our Vision
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 text-justify">
                    To be a benchmark Bangladeshi conglomerate recognized across
                    regional and global markets for heritage-rooted brands,
                    enterprise technology excellence, and principled social
                    impact.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-amber-500/20 dark:bg-[#111827]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1120] text-[#D4AF37] dark:bg-[#090D16] dark:border dark:border-[#D4AF37]/30">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                    Our Mission
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 text-justify">
                    To build high-trust consumer and B2B enterprises powered by
                    transparent governance, modern logistics, and inclusive
                    growth for our partners, artisans, and communities.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-amber-500/20 dark:bg-[#111827]">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-heading text-base font-bold text-[#0B1120] dark:text-white">
                    Core Corporate Values
                  </h3>
                  <span className="corporate-badge-gold">4 Pillars</span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {CORE_VALUES.map((val) => {
                    const Icon = val.icon;
                    return (
                      <div
                        key={val.title}
                        className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-amber-500/15 dark:bg-[#090D16]/70"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className="h-4 w-4 shrink-0 text-[#C59B27] dark:text-[#D4AF37]"
                            aria-hidden="true"
                          />
                          <h4 className="font-heading text-sm font-bold text-[#0B1120] dark:text-white">
                            {val.title}
                          </h4>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {val.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Core Focus */}
      <section
        id="core-focus"
        className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24 dark:border-amber-500/15 dark:bg-[#0B101D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="corporate-badge-gold">Strategic Priorities</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
              Our Core Focus
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CORE_FOCUS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition-colors hover:border-[#C59B27]/45 dark:border-amber-500/20 dark:bg-[#111827] dark:hover:border-[#D4AF37]/45"
                >
                  <div className="flex items-center justify-between">
                    <span className="corporate-badge-gold">{item.badge}</span>
                    <Icon
                      className="h-5 w-5 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 text-justify">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership & Management */}
      <section
        id="leadership"
        className="border-b border-slate-200/80 bg-white py-20 sm:py-24 dark:border-amber-500/15 dark:bg-[#090D16]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="corporate-badge-gold">Executive Stewardship</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
              Leadership &amp; Management
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {LEADERSHIP_PROFILES.map((leader) => (
              <div
                key={leader.name}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-8 dark:border-amber-500/20 dark:bg-[#111827]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B1120] text-[#D4AF37] dark:bg-[#090D16] dark:border dark:border-[#D4AF37]/30">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#0B1120] sm:text-lg dark:text-white">
                      {leader.name}
                    </h3>
                    <p className="text-xs font-semibold tracking-wide text-[#926F12] uppercase dark:text-[#D4AF37]">
                      {leader.role}
                    </p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-300 text-justify">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Milestones Timeline */}
      <section
        id="milestones"
        className="bg-[#F8FAFC] py-20 sm:py-24 dark:bg-[#0B101D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="corporate-badge-gold">Growth Trajectory</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
              Corporate Milestones
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs dark:border-amber-500/20 dark:bg-[#111827]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C59B27] dark:bg-[#D4AF37]" />
                    <span className="font-heading text-2xl font-extrabold text-[#0B1120] dark:text-[#D4AF37]">
                      {item.year}
                    </span>
                  </div>
                  <span className="corporate-badge">{item.badge}</span>
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 text-justify">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
