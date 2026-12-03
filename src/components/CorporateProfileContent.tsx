"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PrintProfileButton } from "@/components/PrintProfileButton";
import { MILESTONES, SUBSIDIARIES } from "@/data/corporate";

export function CorporateProfileContent() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <section className="bg-[#F4F7FA] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/about"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2240] hover:text-[#C59B27]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              {isBn ? "আমাদের সম্পর্কে পাতায় ফিরে যান" : "Back to About Us"}
            </span>
          </Link>
          <PrintProfileButton />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 border-b-2 border-[#C59B27] pb-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-[#0B2240] p-3">
                <Image
                  src="/logos/ebg_logo.png"
                  alt="Elitebanga Group"
                  width={140}
                  height={64}
                  unoptimized
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#9A7611] uppercase">
                  {isBn
                    ? "অফিসিয়াল কর্পোরেট প্রোফাইল · ২০২৬"
                    : "Official Corporate Profile · 2026"}
                </p>
                <h1 className="mt-1 font-heading text-2xl font-extrabold text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "এলিটবঙ্গ গ্রুপ (Elitebanga Group)"
                    : "Elitebanga Group"}
                </h1>
              </div>
            </div>
            <div className="text-xs text-slate-600 sm:text-right">
              <p className="flex items-center gap-1.5 sm:justify-end">
                <MapPin className="h-3.5 w-3.5 text-[#C59B27]" />
                <span>{isBn ? "ঢাকা, বাংলাদেশ" : "Dhaka, Bangladesh"}</span>
              </p>
              <p className="mt-1 flex items-center gap-1.5 sm:justify-end">
                <Mail className="h-3.5 w-3.5 text-[#C59B27]" />
                <span>partnerships@elitebangagroup.com</span>
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="font-heading text-lg font-extrabold tracking-wide text-[#0B2240] uppercase">
              {isBn ? "০১. কর্পোরেট সংক্ষিপ্তসার" : "01. Executive Overview"}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#334155] text-justify">
              {isBn
                ? "এলিটবঙ্গ গ্রুপ বাংলাদেশের একটি বহুমুখী ব্যবসায়িক শিল্পগোষ্ঠী—যা দেশীয় ঐতিহ্যের সাথে আধুনিক বাণিজ্য ও সামাজিক কল্যাণকে সংযুক্ত করে। ঢাকায় প্রধান কার্যালয় নিয়ে গ্রুপটি তিনটি প্রধান অঙ্গপ্রতিষ্ঠান—এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেড (জমিদার), এলিটবঙ্গ ফ্যাশনস লিমিটেড (শিল্পালয়) এবং এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেড (Looklify)—এবং ফ্ল্যাগশিপ মানবিক উদ্যোগ One World Hands পরিচালনা করছে।"
                : "Elitebanga Group is a diversified Bangladeshi business conglomerate bridging local heritage with global commerce and social stewardship. Headquartered in Dhaka, the Group connects three core operating subsidiaries—Elitebanga Food & Beverage Ltd. (Jomidar), Elitebanga Fashions Limited (Shilpalay), and Elitebanga Global Trade Limited (Looklify)—alongside its flagship bilingual social impact initiative, One World Hands."}
            </p>
          </div>

          <div className="mt-8 border-t border-slate-200 pt-8">
            <h2 className="font-heading text-lg font-extrabold tracking-wide text-[#0B2240] uppercase">
              {isBn
                ? "০২. অঙ্গপ্রতিষ্ঠান ও ফ্ল্যাগশিপ ব্র্যান্ডসমূহ"
                : "02. Operating Subsidiaries & Flagship Brands"}
            </h2>
            <div className="mt-4 space-y-4">
              {SUBSIDIARIES.map((sub) => (
                <div
                  key={sub.slug}
                  className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-base font-bold text-[#0B2240]">
                      {sub.companyName}
                    </h3>
                    <span className="corporate-badge-gold">
                      {isBn ? "ব্র্যান্ড: " : "Brand: "}
                      {sub.brand.name}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#334155] text-justify">
                    {sub.companyTagline} {sub.brand.tagline}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-200 pt-8 sm:grid-cols-2">
            <div>
              <h2 className="font-heading text-base font-extrabold tracking-wide text-[#0B2240] uppercase">
                {isBn
                  ? "০৩. সামাজিক অবদান (One World Hands)"
                  : "03. Social Impact (One World Hands)"}
              </h2>
              <ul className="mt-3 space-y-2 text-xs text-[#334155]">
                {(isBn
                  ? [
                      "কমিউনিটি শিক্ষা ও সাক্ষরতা কর্মসূচি",
                      "মৌসুমী ও দুর্যোগকালীন মানবিক ত্রাণ",
                      "তরুণ মেন্টরশিপ ও দক্ষতা উন্নয়ন",
                      "মাঠ পর্যায়ে স্বচ্ছ কেস যাচাইকরণ",
                    ]
                  : [
                      "Community Education & Literacy Programs",
                      "Seasonal & Disaster Humanitarian Relief",
                      "Youth Mentorship & Vocational Skill Building",
                      "Transparent Field Case Verification",
                    ]
                ).map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B27]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-base font-extrabold tracking-wide text-[#0B2240] uppercase">
                {isBn ? "০৪. প্রধান মাইলফলক" : "04. Key Milestones"}
              </h2>
              <ul className="mt-3 space-y-2 text-xs text-[#334155]">
                {MILESTONES.map((m) => (
                  <li key={m.year} className="flex items-start gap-2">
                    <span className="font-heading font-bold text-[#0B2240]">
                      {m.year}:
                    </span>
                    <span>{m.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
