import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  HeartHandshake,
  Landmark,
  Shield,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { SubsidiaryLogo } from "@/components/BrandLogo";
import { BUSINESS_CONCERNS } from "@/data/corporate";

export default function HomePage() {
  return (
    <>
      {/* 1. Executive Hero Banner + Key Corporate Stats */}
      <Hero />

      {/* 2. Concise Corporate Snapshot (Who We Are) */}
      <section className="border-b border-slate-200/80 bg-white py-20 sm:py-24 dark:border-amber-500/15 dark:bg-[#090D16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <span className="corporate-badge-gold">Who We Are</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
                Institutional Governance Rooted in Bangladeshi Heritage
              </h2>
              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300 text-justify">
                Headquartered in Dhaka, Elitebanga Group is a diversified
                business conglomerate uniting five high-trust operating
                concerns across food &amp; beverage, heritage apparel, consumer
                toiletries, global trade, and proprietary financial software.
                Every concern is backed by centralized governance, ethical
                sourcing, and real-time operational clarity through KoriKhata.
              </p>
              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1120] transition-colors hover:border-[#C59B27] hover:text-[#926F12] dark:border-amber-500/25 dark:bg-[#111827] dark:text-white dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                >
                  <span>Read Our Corporate Story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Symmetrical 2-Column Pillars */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-amber-500/20 dark:bg-[#111827]">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1120] text-[#D4AF37] dark:bg-[#090D16] dark:border dark:border-[#D4AF37]/30">
                  <Landmark className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                  Heritage to National Scale
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 text-justify">
                  Elevating authentic Bangladeshi staples and craftsmanship into
                  dependable national and diaspora brands.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 dark:border-amber-500/20 dark:bg-[#111827]">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1120] text-[#D4AF37] dark:bg-[#090D16] dark:border dark:border-[#D4AF37]/30">
                  <Shield className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1120] dark:text-white">
                  Digital Financial Discipline
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 text-justify">
                  Running 100% of subsidiary ledgers, treasury, and inventory
                  reconciliation on our proprietary KoriKhata ERP.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Business Verticals Showcase (Linking to /businesses) */}
      <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24 dark:border-amber-500/15 dark:bg-[#0B101D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="corporate-badge-gold">Our Concerns</span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
                Diversified Business Verticals
              </h2>
              <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
                Five strategic subsidiaries and platforms engineered for
                quality, national reach, and cross-border growth.
              </p>
            </div>
            <Link
              href="/businesses"
              className="inline-flex items-center gap-2 self-start rounded-lg bg-[#0B1120] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] lg:self-auto dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
            >
              <span>Explore All Concerns</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BUSINESS_CONCERNS.map((concern, index) => (
              <div
                key={concern.id}
                className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#C59B27]/50 hover:shadow-md dark:border-amber-500/20 dark:bg-[#111827] dark:hover:border-[#D4AF37]/50 ${
                  index === BUSINESS_CONCERNS.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <SubsidiaryLogo
                        src={concern.logoSrc}
                        alt={concern.companyName}
                        monogram={concern.monogram}
                      />
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          {concern.companyName}
                        </p>
                        <h3 className="font-heading text-lg font-extrabold text-[#0B1120] sm:text-xl dark:text-white">
                          {concern.flagshipBrand}
                          {concern.bengaliName && (
                            <span className="ml-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
                              ({concern.bengaliName})
                            </span>
                          )}
                        </h3>
                      </div>
                    </div>
                    <span className="corporate-badge shrink-0">
                      {concern.categoryBadge}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 text-justify">
                    {concern.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <Link
                    href={`/businesses#${concern.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1120] transition-colors hover:text-[#926F12] dark:text-slate-200 dark:hover:text-[#D4AF37]"
                  >
                    <span>View Division Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>

                  {concern.isExternal && concern.href && (
                    <a
                      href={concern.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-[#C59B27]/40 bg-[#C59B27]/10 px-3 py-1.5 text-xs font-semibold text-[#926F12] transition-colors hover:bg-[#C59B27] hover:text-white dark:border-[#D4AF37]/35 dark:bg-[#D4AF37]/12 dark:text-[#D4AF37] dark:hover:bg-[#D4AF37] dark:hover:text-[#090D16]"
                    >
                      <span>Visit Platform</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Social Impact Highlight (One World Hands) */}
      <section className="border-b border-slate-200/80 bg-white py-20 sm:py-24 dark:border-amber-500/15 dark:bg-[#090D16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#C59B27]/30 bg-[#F8FAFC] p-7 sm:p-10 dark:border-amber-500/25 dark:bg-[#111827]">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="corporate-badge-gold">
                    <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
                    What We Contribute
                  </span>
                  <span className="corporate-badge">Bilingual CSR Portal</span>
                </div>
                <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B1120] sm:text-3xl dark:text-white">
                  One World Hands: Empowering Communities Across Bangladesh
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300 text-justify">
                  Through our dedicated bilingual social welfare initiative,
                  Elitebanga Group invests directly in community education,
                  humanitarian relief, environmental stewardship, and dignified
                  workplace standards.
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {[
                    "Grassroots Education",
                    "Environmental Stewardship",
                    "Workplace Safety & Wellbeing",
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

              <div className="flex flex-col gap-3 lg:col-span-4">
                <a
                  href="https://one-world-hands.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B1120] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
                >
                  <span>Visit One World Hands</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/contribute"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1120] transition-colors hover:border-[#C59B27] hover:text-[#926F12] dark:border-amber-500/25 dark:bg-[#090D16] dark:text-slate-100 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                >
                  <span>Our ESG &amp; CSR Commitment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Executive B2B Partnership CTA Band */}
      <section className="bg-[#0B1120] py-20 text-white sm:py-24 dark:bg-[#0B101D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/12 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#D4AF37] uppercase">
                B2B &amp; Strategic Alliances
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Ready to Partner With Elitebanga Group?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Connect directly with our corporate desk for regional
                distribution, institutional supply, cross-border sourcing, or
                strategic investment inquiries.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm font-bold text-[#090D16] transition-colors hover:bg-[#E5C158]"
              >
                <span>Initiate B2B Inquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D4AF37]/50 hover:text-[#D4AF37]"
              >
                <span>Explore Careers</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
