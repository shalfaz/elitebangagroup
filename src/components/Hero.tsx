import Link from "next/link";
import { ArrowRight, Building2, ChevronRight, ShieldCheck } from "lucide-react";
import { CORPORATE_STATS } from "@/data/corporate";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] dark:border-amber-500/15 dark:bg-[#090D16]">
      {/* Subtle architectural grid & royal gold ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-28 right-0 h-[420px] w-[420px] rounded-full bg-[#C59B27]/10 blur-3xl dark:bg-[#D4AF37]/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Executive Copy */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="corporate-badge-gold">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                Diversified Bangladeshi Conglomerate
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C59B27] dark:bg-[#D4AF37]" />
                Dhaka, Bangladesh · Global Commerce
              </span>
            </div>

            <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#0B1120] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] dark:text-white">
              Building Tomorrow&apos;s Enterprises,{" "}
              <span className="text-[#C59B27] dark:text-[#D4AF37]">
                Rooted in Heritage
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300 text-justify">
              Elitebanga Group is a premier Bangladeshi business conglomerate
              connecting heritage consumer brands, personal care, artisanal
              fashion, cross-border commerce, and proprietary enterprise
              technology—governed with institutional discipline and enduring
              social responsibility.
            </p>

            {/* Dual CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/businesses"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1120] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1E293B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] focus-visible:ring-offset-2 dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
              >
                <span>Explore Our Businesses</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B1120] shadow-xs transition-all hover:border-[#C59B27]/60 hover:bg-slate-50 hover:text-[#926F12] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] focus-visible:ring-offset-2 dark:border-amber-500/25 dark:bg-[#111827] dark:text-slate-100 dark:hover:border-[#D4AF37]/60 dark:hover:text-[#D4AF37]"
              >
                <span>Corporate Partnership</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Governance Trust Strip */}
            <div className="mt-8 flex items-center gap-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <ShieldCheck
                className="h-4 w-4 shrink-0 text-[#C59B27] dark:text-[#D4AF37]"
                aria-hidden="true"
              />
              <span>
                Unified multi-tenant ERP &amp; financial governance powered by{" "}
                <strong className="font-semibold text-[#0B1120] dark:text-slate-200">
                  KoriKhata (কড়িখাঁটি)
                </strong>
              </span>
            </div>
          </div>

          {/* Right Architectural Ecosystem Panel */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-amber-500/20 dark:bg-[#111827] dark:shadow-black/40">
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-slate-800">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Conglomerate Architecture
                  </p>
                  <p className="mt-0.5 font-heading text-sm font-bold text-[#0B1120] dark:text-white">
                    Elitebanga Group Ecosystem
                  </p>
                </div>
                <span className="corporate-badge-gold">5 Concerns</span>
              </div>

              {/* Clean Royal Gold & Obsidian Hub SVG */}
              <svg
                viewBox="0 0 420 290"
                className="h-auto w-full"
                role="img"
                aria-label="Elitebanga Group ecosystem connecting Jomidar, Shilpalay, Toiletries, Looklify, KoriKhata, and One World Hands"
              >
                <g
                  stroke="currentColor"
                  className="text-slate-300 dark:text-amber-500/30"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                >
                  <line x1="210" y1="132" x2="95" y2="48" />
                  <line x1="210" y1="132" x2="325" y2="48" />
                  <line x1="210" y1="132" x2="78" y2="145" />
                  <line x1="210" y1="132" x2="342" y2="145" />
                  <line x1="210" y1="132" x2="210" y2="214" />
                  <line x1="210" y1="214" x2="210" y2="255" />
                </g>

                {/* Top Left: Food & Beverage */}
                <g transform="translate(14, 18)">
                  <rect
                    width="158"
                    height="54"
                    rx="10"
                    className="fill-slate-50 stroke-slate-200 dark:fill-[#090D16] dark:stroke-amber-500/25"
                    strokeWidth="1.2"
                  />
                  <text
                    x="14"
                    y="24"
                    className="fill-[#0B1120] dark:fill-white text-[11.5px] font-bold"
                  >
                    Jomidar
                  </text>
                  <text
                    x="14"
                    y="41"
                    className="fill-slate-500 dark:fill-slate-400 text-[9.5px]"
                  >
                    Food &amp; Beverage Ltd.
                  </text>
                </g>

                {/* Top Right: Fashions */}
                <g transform="translate(248, 18)">
                  <rect
                    width="158"
                    height="54"
                    rx="10"
                    className="fill-slate-50 stroke-slate-200 dark:fill-[#090D16] dark:stroke-amber-500/25"
                    strokeWidth="1.2"
                  />
                  <text
                    x="14"
                    y="24"
                    className="fill-[#0B1120] dark:fill-white text-[11.5px] font-bold"
                  >
                    Shilpalay
                  </text>
                  <text
                    x="14"
                    y="41"
                    className="fill-slate-500 dark:fill-slate-400 text-[9.5px]"
                  >
                    Fashions Limited
                  </text>
                </g>

                {/* Mid Left: Toiletries */}
                <g transform="translate(14, 118)">
                  <rect
                    width="116"
                    height="54"
                    rx="10"
                    className="fill-slate-50 stroke-slate-200 dark:fill-[#090D16] dark:stroke-amber-500/25"
                    strokeWidth="1.2"
                  />
                  <text
                    x="12"
                    y="24"
                    className="fill-[#0B1120] dark:fill-white text-[11px] font-bold"
                  >
                    Toiletries
                  </text>
                  <text
                    x="12"
                    y="41"
                    className="fill-slate-500 dark:fill-slate-400 text-[9.5px]"
                  >
                    Personal Care
                  </text>
                </g>

                {/* Mid Right: Looklify */}
                <g transform="translate(290, 118)">
                  <rect
                    width="116"
                    height="54"
                    rx="10"
                    className="fill-slate-50 stroke-slate-200 dark:fill-[#090D16] dark:stroke-amber-500/25"
                    strokeWidth="1.2"
                  />
                  <text
                    x="12"
                    y="24"
                    className="fill-[#0B1120] dark:fill-white text-[11px] font-bold"
                  >
                    Looklify
                  </text>
                  <text
                    x="12"
                    y="41"
                    className="fill-slate-500 dark:fill-slate-400 text-[9.5px]"
                  >
                    Global Trade
                  </text>
                </g>

                {/* Lower Center: KoriKhata */}
                <g transform="translate(115, 194)">
                  <rect
                    width="190"
                    height="42"
                    rx="9"
                    className="fill-slate-50 stroke-[#C59B27]/45 dark:fill-[#090D16] dark:stroke-[#D4AF37]/40"
                    strokeWidth="1.2"
                  />
                  <text
                    x="95"
                    y="19"
                    textAnchor="middle"
                    className="fill-[#0B1120] dark:fill-white text-[11px] font-bold"
                  >
                    KoriKhata (কড়িখাঁটি)
                  </text>
                  <text
                    x="95"
                    y="33"
                    textAnchor="middle"
                    className="fill-[#926F12] dark:fill-[#D4AF37] text-[9px] font-semibold"
                  >
                    Enterprise ERP &amp; Ledger Backbone
                  </text>
                </g>

                {/* Bottom Bar: One World Hands */}
                <g transform="translate(95, 250)">
                  <rect
                    width="230"
                    height="32"
                    rx="8"
                    className="fill-[#C59B27]/12 stroke-[#C59B27]/35 dark:fill-[#D4AF37]/12 dark:stroke-[#D4AF37]/35"
                    strokeWidth="1.1"
                  />
                  <circle cx="18" cy="16" r="3.5" fill="#D4AF37" />
                  <text
                    x="30"
                    y="20"
                    className="fill-[#926F12] dark:fill-[#D4AF37] text-[10.5px] font-semibold"
                  >
                    One World Hands · Social Impact
                  </text>
                </g>

                {/* Center Hub: Elitebanga Group */}
                <g transform="translate(144, 102)">
                  <rect
                    width="132"
                    height="60"
                    rx="12"
                    fill="#0B1120"
                    stroke="#D4AF37"
                    strokeWidth="1.4"
                  />
                  <rect
                    x="48"
                    y="0"
                    width="36"
                    height="3"
                    rx="1.5"
                    fill="#D4AF37"
                  />
                  <text
                    x="66"
                    y="28"
                    textAnchor="middle"
                    className="fill-white text-[11.5px] font-extrabold tracking-wide"
                  >
                    ELITEBANGA
                  </text>
                  <text
                    x="66"
                    y="45"
                    textAnchor="middle"
                    className="fill-[#D4AF37] text-[9px] font-semibold tracking-widest uppercase"
                  >
                    Group Hub
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Key Corporate Stats Bar */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-amber-500/20 dark:bg-[#111827]">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:divide-x lg:divide-slate-200 dark:lg:divide-slate-800">
            {CORPORATE_STATS.map((stat, idx) => (
              <div key={stat.label} className={idx > 0 ? "lg:pl-7" : ""}>
                <p className="font-heading text-2xl font-extrabold tracking-tight text-[#0B1120] sm:text-3xl dark:text-[#D4AF37]">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-semibold tracking-wide text-slate-600 uppercase dark:text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
