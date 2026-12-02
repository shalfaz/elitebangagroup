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
    <section className="bg-[#F4F7FA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  isActive
                    ? "bg-[#0B2240] text-white"
                    : "border border-slate-200 bg-white text-[#0B2240] hover:border-[#C59B27] hover:text-[#9A7611]"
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
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="corporate-badge-gold">{news.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {news.date}
                  </span>
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  {news.subsidiary}
                </p>
                <h2 className="mt-1 font-heading text-lg font-bold leading-snug text-[#0B2240] sm:text-xl">
                  {news.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#334155] text-justify">
                  {news.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7611]">
                  <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
                  Official Corporate Release
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Press Inquiries Callout */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <span className="corporate-badge">Media Relations</span>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#0B2240]">
                Press Kit &amp; Media Inquiries
              </h3>
              <p className="mt-1.5 max-w-xl text-sm text-[#334155]">
                Journalists, analysts, and event organizers may contact our
                Corporate Communications Desk for official statements and brand
                assets.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#0B2240] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#102A43]"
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
