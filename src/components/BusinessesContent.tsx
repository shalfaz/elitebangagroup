"use client";

import { useLanguage } from "@/context/LanguageContext";
import { PageHeader } from "@/components/PageHeader";
import { ConcernCardsGrid } from "@/components/ConcernCardsGrid";

export function BusinessesContent() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <>
      <PageHeader
        badge="Our Businesses & Concerns"
        badgeBn="আমাদের প্রতিষ্ঠানসমূহ"
        breadcrumb="Our Businesses"
        breadcrumbBn="আমাদের প্রতিষ্ঠান"
        title="Diversified Subsidiaries Built on Quality & Trust"
        titleBn="মান ও আস্থার ওপর প্রতিষ্ঠিত বহুমুখী অঙ্গপ্রতিষ্ঠানসমূহ"
        description="Select any Elitebanga Group operating subsidiary below to explore its corporate overview, operational focus, and flagship brand."
        descriptionBn="এলিটবঙ্গ গ্রুপের যেকোনো অঙ্গপ্রতিষ্ঠান নির্বাচন করে এর কর্পোরেট পরিচিতি, পরিচালনাগত কার্যক্রম এবং ফ্ল্যাগশিপ ব্র্যান্ড সম্পর্কে জানুন।"
        backgroundImage="/images/hero-fmcg.jpg"
      />

      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="corporate-badge-gold">
              {isBn ? "পরিচালনাধীন অঙ্গপ্রতিষ্ঠান" : "Operating Subsidiaries"}
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B2240] sm:text-3xl">
              {isBn
                ? "আমাদের প্রধান ব্যবসায়িক প্রতিষ্ঠানসমূহ"
                : "Our Core Business Concerns"}
            </h2>
          </div>

          <ConcernCardsGrid />
        </div>
      </section>
    </>
  );
}
