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
import {
  ScrollSpySidebar,
  type ScrollSpyItem,
} from "@/components/ScrollSpySidebar";
import { LEADERSHIP_PROFILES, MILESTONES } from "@/data/corporate";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Elitebanga Group's corporate story, vision, mission, core values, executive leadership, and milestones.",
};

const ABOUT_NAV_ITEMS: ScrollSpyItem[] = [
  { id: "who-we-are", number: "01", label: "Who We Are" },
  { id: "vision", number: "02", label: "Vision, Mission & Values" },
  { id: "core-focus", number: "03", label: "Our Core Focus" },
  { id: "leadership", number: "04", label: "Leadership & Management" },
  { id: "milestones", number: "05", label: "Corporate Milestones" },
];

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
      "Data-driven supply chains, batch-level quality assurance, and disciplined financial governance across every concern.",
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
      "Transforming culturally rooted Bangladeshi categories—traditional food staples and handcrafted Panjabis—into trusted national and diaspora brands.",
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
    title: "Quality Assurance & Supply Excellence",
    description:
      "Enforcing rigorous ISO-aligned quality benchmarks, traceable agricultural and textile procurement, and dependable nationwide distribution.",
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
        description="Elitebanga Group is a diversified Bangladeshi conglomerate established to build generational enterprises anchored in operational discipline, quality assurance, and community stewardship."
        backgroundImage="/images/hero-heritage.jpg"
      />

      <section className="bg-[#F4F7FA]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Sticky Scroll-Spy Sidebar */}
          <ScrollSpySidebar title="About Us" items={ABOUT_NAV_ITEMS} />

          {/* Right Content Sections */}
          <div className="space-y-16 lg:col-span-9">
            {/* 01 — Who We Are */}
            <article
              id="who-we-are"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
            >
              <div className="flex items-center gap-3">
                <span className="corporate-badge-gold">01 · Who We Are</span>
              </div>
              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                Corporate Story &amp; Conglomerate Ethos
              </h2>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                <p>
                  Elitebanga Group was founded in Dhaka with a clear
                  institutional mandate: to build enduring Bangladeshi
                  enterprises that honor local heritage while competing at
                  modern global standards. Serving as a strategic holding and
                  operational hub, the Group connects three core operating
                  subsidiaries across Food &amp; Beverage, Artisanal Fashions,
                  and Global Trade.
                </p>
                <p>
                  Rather than operating fragmented ventures, Elitebanga Group
                  compounds capability across its ecosystem. Supply chains
                  cultivated for{" "}
                  <strong className="font-semibold text-[#0B2240]">
                    Jomidar
                  </strong>{" "}
                  and{" "}
                  <strong className="font-semibold text-[#0B2240]">
                    Shilpalay
                  </strong>{" "}
                  work hand-in-hand with the cross-border commercial
                  infrastructure of{" "}
                  <strong className="font-semibold text-[#0B2240]">
                    Looklify
                  </strong>{" "}
                  under unified corporate stewardship and institutional
                  discipline.
                </p>
                <p>
                  Every commercial milestone is paired with a long-term
                  commitment to social upliftment through{" "}
                  <strong className="font-semibold text-[#0B2240]">
                    One World Hands
                  </strong>
                  , ensuring our growth creates dignified livelihoods,
                  transparent B2B partnerships, and resilient communities
                  nationwide.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Governance Model
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold text-[#0B2240]">
                    Centralized Treasury &amp; Institutional Audit
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-4">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Partner Promise
                  </p>
                  <p className="mt-1 font-heading text-sm font-bold text-[#0B2240]">
                    Generational B2B &amp; Consumer Reliability
                  </p>
                </div>
              </div>
            </article>

            {/* 02 — Vision, Mission & Values */}
            <article
              id="vision"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
            >
              <span className="corporate-badge-gold">
                02 · Vision, Mission &amp; Values
              </span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                Guiding Principles for Long-Term Value
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2240]">
                    Our Vision
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                    To be a benchmark Bangladeshi conglomerate recognized across
                    regional and global markets for heritage-rooted brands,
                    operational excellence, and principled social impact.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2240]">
                    Our Mission
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                    To build high-trust consumer and B2B enterprises powered by
                    transparent governance, modern logistics, and inclusive
                    growth for our partners, artisans, and communities.
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-100 pt-7">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-heading text-lg font-bold text-[#0B2240]">
                    Core Corporate Values
                  </h3>
                  <span className="corporate-badge">4 Pillars</span>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {CORE_VALUES.map((val) => {
                    const Icon = val.icon;
                    return (
                      <div
                        key={val.title}
                        className="rounded-xl border border-slate-200 bg-[#F4F7FA]/70 p-5"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon
                            className="h-4 w-4 shrink-0 text-[#C59B27]"
                            aria-hidden="true"
                          />
                          <h4 className="font-heading text-sm font-bold text-[#0B2240]">
                            {val.title}
                          </h4>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                          {val.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>

            {/* 03 — Our Core Focus */}
            <article
              id="core-focus"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
            >
              <span className="corporate-badge-gold">03 · Our Core Focus</span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                Four Strategic Pillars of Execution
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {CORE_FOCUS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 transition-colors hover:border-[#C59B27]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="corporate-badge-gold">
                          {item.badge}
                        </span>
                        <Icon
                          className="h-5 w-5 text-[#0B2240]/50"
                          aria-hidden="true"
                        />
                      </div>
                      <h3 className="mt-4 font-heading text-base font-bold text-[#0B2240]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#334155] text-justify">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </article>

            {/* 04 — Leadership & Management */}
            <article
              id="leadership"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
            >
              <span className="corporate-badge-gold">
                04 · Leadership &amp; Management
              </span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                Executive Stewardship Across Our Concerns
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {LEADERSHIP_PROFILES.map((leader) => (
                  <div
                    key={leader.name}
                    className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                        <Users className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-heading text-base font-bold text-[#0B2240]">
                          {leader.name}
                        </h3>
                        <p className="text-[11px] font-semibold tracking-wide text-[#9A7611] uppercase">
                          {leader.role}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[#334155] text-justify">
                      {leader.bio}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* 05 — Corporate Milestones (4 Unique Years, Rendered Once) */}
            <article
              id="milestones"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10"
            >
              <span className="corporate-badge-gold">
                05 · Corporate Milestones
              </span>
              <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                Our Growth Trajectory
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {MILESTONES.map((item) => (
                  <div
                    key={item.year}
                    className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 transition-colors hover:border-[#C59B27]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#C59B27]" />
                        <span className="font-heading text-xl font-extrabold text-[#0B2240]">
                          {item.year}
                        </span>
                      </div>
                      <span className="corporate-badge">{item.badge}</span>
                    </div>
                    <h3 className="mt-3.5 font-heading text-base font-bold text-[#0B2240]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155] text-justify">
                      {item.description}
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
