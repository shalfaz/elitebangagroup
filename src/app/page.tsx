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
import { SubsidiaryLogo } from "@/components/BrandLogo";
import { BUSINESS_CONCERNS, NEWS_ITEMS } from "@/data/corporate";

const GLANCE_METRICS = [
  {
    value: "5+",
    label: "Business Verticals",
    sub: "Diversified Concerns",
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
    label: "Digital ERP Governance",
    sub: "Powered by KoriKhata",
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
                  is an emerging corporate conglomerate uniting local
                  Bangladeshi heritage with modern enterprise discipline. Across
                  Food &amp; Beverage, Fashions, Toiletries, Global Trade, and
                  Enterprise Technology, our operating concerns deliver
                  consistent quality to households and B2B partners nationwide.
                </p>
                <p>
                  Every subsidiary operates under centralized financial
                  governance powered by our proprietary multi-tenant ERP,{" "}
                  <strong className="font-semibold text-[#0B2240]">
                    KoriKhata (কড়িখাঁটি)
                  </strong>
                  —ensuring audit readiness, supply-chain traceability, and
                  long-term institutional reliability.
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
                Explore the flagship brands and specialized concerns powering
                Elitebanga Group across consumer staples, apparel, personal
                care, global commerce, and enterprise software.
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

          {/* Crisp White Logo-First Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_CONCERNS.map((concern) => (
              <article
                key={concern.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:border-[#C59B27] hover:shadow-md"
              >
                <div>
                  {/* Logo Tile Header */}
                  <div className="flex items-start justify-between gap-4">
                    <SubsidiaryLogo
                      src={concern.logoSrc}
                      alt={concern.companyName}
                      monogram={concern.monogram}
                      size="md"
                    />
                    <span className="corporate-badge shrink-0">
                      {concern.categoryBadge}
                    </span>
                  </div>

                  <p className="mt-5 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    {concern.companyName}
                  </p>
                  <h3 className="mt-1 font-heading text-xl font-extrabold text-[#0B2240]">
                    {concern.flagshipBrand}
                    {concern.bengaliName && (
                      <span className="ml-1.5 text-sm font-semibold text-slate-500">
                        ({concern.bengaliName})
                      </span>
                    )}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#334155] text-justify">
                    {concern.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    href={`/businesses#${concern.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2240] transition-colors group-hover:text-[#C59B27]"
                  >
                    <span>Explore Division</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {concern.isExternal && concern.href && (
                    <a
                      href={concern.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#C59B27]/40 bg-[#C59B27]/10 px-2.5 py-1 text-xs font-semibold text-[#9A7611] transition-colors hover:bg-[#C59B27] hover:text-white"
                    >
                      <span>Visit Site</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}

            {/* 6th Balanced Tile: B2B Partnership Hub */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#0B2240] bg-[#0B2240] p-6 text-white shadow-sm">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/50 bg-[#C59B27]/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#E5C158] uppercase">
                  B2B &amp; Distribution
                </span>
                <h3 className="mt-5 font-heading text-2xl font-extrabold text-white">
                  Partner With Elitebanga Group
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200 text-justify">
                  Seeking regional distribution for Jomidar or Elitebanga
                  Toiletries, institutional supply, or cross-border trade
                  alliances? Connect directly with our corporate desk.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C59B27] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A67F1E]"
              >
                <span>Initiate B2B Inquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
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
