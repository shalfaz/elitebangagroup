"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Newspaper } from "lucide-react";
import { NEWS_ITEMS, type NewsItem } from "@/data/corporate";

const CATEGORIES: Array<"All" | NewsItem["category"]> = [
  "All",
  "Press Release",
  "Brand Story",
  "Enterprise Tech",
  "Social Impact",
];

export function MediaFeed() {
  const [activeCategory, setActiveCategory] = useState<
    "All" | NewsItem["category"]
  >("All");

  const filteredItems =
    activeCategory === "All"
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section className="bg-white py-20 sm:py-24 dark:bg-[#090D16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6 dark:border-slate-800">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "bg-[#0B1120] text-white dark:bg-[#D4AF37] dark:text-[#090D16]"
                    : "border border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-[#C59B27]/60 hover:text-[#926F12] dark:border-amber-500/20 dark:bg-[#111827] dark:text-slate-300 dark:hover:border-[#D4AF37]/50 dark:hover:text-[#D4AF37]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Symmetrical 2-Column Press Releases Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredItems.map((news) => (
            <article
              key={news.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 shadow-xs transition-colors hover:border-[#C59B27]/45 dark:border-amber-500/20 dark:bg-[#111827] dark:hover:border-[#D4AF37]/45"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="corporate-badge-gold">{news.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {news.date}
                  </span>
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {news.subsidiary}
                </p>
                <h2 className="mt-1 font-heading text-lg font-bold leading-snug text-[#0B1120] sm:text-xl dark:text-white">
                  {news.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300 text-justify">
                  {news.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4 dark:border-slate-800">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#926F12] dark:text-[#D4AF37]">
                  <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
                  Official Corporate Release
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Press Inquiries Callout */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-9 dark:border-amber-500/20 dark:bg-[#111827]">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="corporate-badge">Media Relations</span>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#0B1120] dark:text-white">
                Press Kit &amp; Media Inquiries
              </h3>
              <p className="mt-1.5 max-w-xl text-sm text-slate-600 dark:text-slate-300">
                Journalists, analysts, and event organizers may contact our
                Corporate Communications Desk for official statements and brand
                assets.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0B1120] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E293B] dark:bg-[#D4AF37] dark:text-[#090D16] dark:hover:bg-[#E5C158]"
            >
              <span>Contact Media Desk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
