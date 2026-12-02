import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Cpu,
  Eye,
  Globe2,
  HardHat,
  HeartHandshake,
  Leaf,
  MapPin,
  Target,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { ConcernCardsGrid } from "@/components/ConcernCardsGrid";
import { NEWS_ITEMS } from "@/data/corporate";

const GLANCE_METRICS = [
  {
    value: "3",
    label: "Core Subsidiaries",
    sub: "Food, Fashion & Global Trade",
    icon: Building2,
  },
  {
    value: "64",
    label: "Districts Reach",
    sub: "Nationwide Network",
    icon: MapPin,
  },
  {
    value: "100%",
    label: "Quality Governed",
    sub: "ISO-Aligned Operations",
    icon: Cpu,
  },
  {
    value: "Global",
    label: "Trade Network",
    sub: "Cross-Border Commerce",
    icon: Globe2,
  },
];

const CSR_CARDS = [
  {
    title: "Community — One World Hands",
    badge: "Social Welfare",
    description:
      "Bilingual community education, youth mentorship, and seasonal humanitarian relief programs reaching underserved families across Bangladesh.",
    href: "/contribute#community",
    externalHref: "https://one-world-hands.vercel.app",
    imageSrc: "/images/hero-community.jpg",
    icon: HeartHandshake,
  },
  {
    title: "Sustainability & Environment",
    badge: "Responsible Growth",
    description:
      "Direct-from-origin agricultural sourcing, recyclable packaging transitions, and energy-conscious logistics across every operating concern.",
    href: "/contribute#sustainability",
    imageSrc: "/images/hero-fmcg.jpg",
    icon: Leaf,
  },
  {
    title: "Workplace Safety & Wellbeing",
    badge: "People First",
    description:
      "Zero-compromise occupational safety, dignified artisan workshops, fair compensation, and structured career growth for our teams.",
    href: "/contribute#safety",
    imageSrc: "/images/hero-heritage.jpg",
    icon: HardHat,
  },
];

export default function HomePage() {
  const latestNews = NEWS_ITEMS.slice(0, 3);

  return (
    <>
      {/* 1. Full-Width Interactive Hero Banner Slider */}
      <Hero />

      {/* 2. At A Glance / Key Corporate Metrics Strip */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-200">
            {GLANCE_METRICS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className={`flex items-center gap-4 ${
                    idx > 0 ? "lg:pl-7" : ""
                  }`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4F7FA] text-[#0B2240] ring-1 ring-slate-200">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                      {item.value}
                    </p>
                    <p className="text-xs font-bold tracking-wide text-[#0B2240] uppercase">
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500">{item.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Who We Are (Corporate Overview — Soft Cool-Gray #F4F7FA) */}
      <section className="border-b border-slate-200 bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Left: Justified Corporate Story */}
            <div>
              <span className="corporate-badge-gold">Who We Are</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                A Diversified Bangladeshi Conglomerate Built on Trust
              </h2>

              <div className="mt-5 space-y-4 text-sm leading-7 text-[#334155] sm:text-base text-justify">
                <p>
                  Headquartered in Dhaka,{" "}
                  <strong className="font-semibold text-[#0B2240]">
                    Elitebanga Group
                  </strong>{" "}
                  is a diversified Bangladeshi conglomerate uniting local
                  heritage with modern enterprise discipline. Across Food &amp;
                  Beverage (Jomidar), Artisanal Fashions (Shilpalay), and Global
                  Trade (Looklify), our operating concerns deliver consistent
                  quality to households and B2B partners nationwide.
                </p>
                <p>
                  Every subsidiary operates under centralized corporate
                  governance, strict quality assurance, and ethical sourcing—
                  ensuring supply-chain traceability, partner trust, and
                  long-term institutional reliability alongside our social
                  welfare work through{" "}
                  <strong className="font-semibold text-[#0B2240]">
                    One World Hands
                  </strong>
                  .
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B2240] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#102A43]"
                >
                  <span>Discover Our Heritage</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611]"
                >
                  <span>Corporate Inquiries</span>
                </Link>
              </div>
            </div>

            {/* Right: Architectural Visual + Vision & Mission Highlights */}
            <div className="space-y-5">
              <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:h-64">
                <Image
                  src="/images/hero-heritage.jpg"
                  alt="Elitebanga Group Corporate Excellence"
                  fill
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <p className="text-[11px] font-bold tracking-widest text-[#E5C158] uppercase">
                      Corporate Headquarters
                    </p>
                    <p className="font-heading text-base font-bold text-white">
                      Dhaka, Bangladesh
                    </p>
                  </div>
                  <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-xs">
                    Est. 2021
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#0B2240]">
                      Our Vision
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#334155] text-justify">
                    To stand as a benchmark Bangladeshi conglomerate admired for
                    heritage-rooted brands, digital precision, and social
                    stewardship.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                      <Target className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-[#0B2240]">
                      Our Mission
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#334155] text-justify">
                    To build high-trust consumer and B2B enterprises delivering
                    enduring value for customers, distributors, and communities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Brands & Concerns (Logo-First Showcase Grid — Pure White #FFFFFF) */}
      <section className="border-b border-slate-200 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="corporate-badge-gold">Our Brands &amp; Concerns</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                Diversified Enterprises Serving Millions
              </h2>
              <p className="mt-3 text-base text-[#334155]">
                Explore the operating subsidiaries and flagship brands powering
                Elitebanga Group across Food &amp; Beverage, Heritage Fashions,
                and Global Trade.
              </p>
            </div>
            <Link
              href="/businesses"
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0B2240] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#102A43] lg:self-auto"
            >
              <span>View All Concerns</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Logo-First Interactive Concern Cards */}
          <div className="mt-12">
            <ConcernCardsGrid />
          </div>
        </div>
      </section>

      {/* 5. What We Contribute (3-Column Visual CSR Cards — Soft Cool-Gray #F4F7FA) */}
      <section className="border-b border-slate-200 bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="corporate-badge-gold">What We Contribute</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                Committed to People, Community &amp; Planet
              </h2>
              <p className="mt-3 text-base text-[#334155]">
                Sustainable enterprise growth begins with empowering local
                communities, safeguarding our environment, and maintaining
                dignified workplaces.
              </p>
            </div>
            <Link
              href="/contribute"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611] lg:self-auto"
            >
              <span>View CSR &amp; ESG Report</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {CSR_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-[#0B2240]">
                    <Image
                      src={card.imageSrc}
                      alt={card.title}
                      fill
                      unoptimized
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/75 via-[#0B2240]/20 to-transparent" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wider text-[#0B2240] uppercase shadow-xs">
                      <Icon className="h-3.5 w-3.5 text-[#C59B27]" />
                      {card.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#0B2240]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2240] transition-colors hover:text-[#C59B27]"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      {card.externalHref && (
                        <a
                          href={card.externalHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A7611] hover:underline"
                        >
                          <span>Portal</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. News & Updates Preview (3-Column Corporate News Cards — Pure White #FFFFFF) */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="corporate-badge-gold">News &amp; Media</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                Latest Corporate Announcements
              </h2>
            </div>
            <Link
              href="/media"
              className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611] lg:self-auto"
            >
              <span>All News &amp; Media</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestNews.map((news) => (
              <article
                key={news.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="corporate-badge">{news.category}</span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {news.date}
                    </span>
                  </div>
                  <p className="mt-4 text-[11px] font-semibold tracking-wider text-[#9A7611] uppercase">
                    {news.subsidiary}
                  </p>
                  <h3 className="mt-1 font-heading text-base font-bold leading-snug text-[#0B2240]">
                    {news.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                    {news.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <Link
                    href="/media"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2240] transition-colors hover:text-[#C59B27]"
                  >
                    <span>Read More</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
