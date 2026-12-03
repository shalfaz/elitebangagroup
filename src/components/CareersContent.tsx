"use client";

import { Award, Compass, ShieldCheck, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PageHeader } from "@/components/PageHeader";
import { CareersPortal } from "@/components/CareersPortal";

export function CareersContent() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const culturePillars = [
    {
      title: isBn ? "মেধাভিত্তিক অগ্রগতি" : "Merit-Driven Advancement",
      description: isBn
        ? "আমরা দায়িত্বশীলতা, দক্ষতা এবং পরিমাপযোগ্য সাফল্যকে মূল্যায়ন করি—এবং আমাদের বহুমুখী অঙ্গপ্রতিষ্ঠানে ক্যারিয়ার গঠনের সুযোগ প্রদান করি।"
        : "We recognize ownership, intellectual rigor, and measurable results—offering structured mobility across our diversified concerns.",
      icon: Award,
    },
    {
      title: isBn ? "বহুমুখী খাতে কাজের অভিজ্ঞতা" : "Cross-Vertical Exposure",
      description: isBn
        ? "কর্মীরা খাদ্য বিতরণ, ঐতিহ্যবাহী পোশাক শিল্প এবং আন্তর্জাতিক ই-কমার্স খাতে বাস্তব অভিজ্ঞতা অর্জনের সুযোগ পান।"
        : "Team members gain rare experience spanning FMCG food distribution, heritage apparel craftsmanship, and global e-commerce.",
      icon: Compass,
    },
    {
      title: isBn
        ? "মর্যাদাপূর্ণ ও নিরাপদ কর্মপরিবেশ"
        : "Dignified & Safe Workplaces",
      description: isBn
        ? "আমাদের সকল কার্যালয় ও অপারেশনাল সাইটে স্বচ্ছ মানবসম্পদ নীতিমালা, নিরাপত্তা মানদণ্ড এবং পারস্পরিক সম্মান বজায় রাখা হয়।"
        : "We uphold transparent HR practices, workplace safety standards, and respectful collaboration across offices and operational sites.",
      icon: ShieldCheck,
    },
    {
      title: isBn ? "উদ্দেশ্যমুখী দলগত সংস্কৃতি" : "Purpose-Led Teams",
      description: isBn
        ? "আমাদের প্রতিটি কর্মী কেবল ব্যবসায়িক সাফল্যেই নয়, বরং One World Hands-এর মাধ্যমে সামাজিক কল্যাণেও অবদান রাখেন।"
        : "Every employee contributes not only to commercial excellence, but also to community resilience through One World Hands.",
      icon: Users,
    },
  ];

  return (
    <>
      <PageHeader
        badge="Careers at Elitebanga"
        badgeBn="এলিটবঙ্গ গ্রুপে ক্যারিয়ার"
        breadcrumb="Careers"
        breadcrumbBn="ক্যারিয়ার"
        title="Build Your Career With a Next-Generation Conglomerate"
        titleBn="আগামী প্রজন্মের শিল্পগোষ্ঠীর সাথে আপনার ক্যারিয়ার গড়ুন"
        description="We welcome ambitious operators, brand builders, and supply-chain leaders ready to shape Bangladesh's premier heritage-and-commerce enterprises."
        descriptionBn="বাংলাদেশের ঐতিহ্য ও আধুনিক বাণিজ্য খাতের অগ্রযাত্রায় নেতৃত্ব দিতে আগ্রহী মেধাবী পেশাজীবীদের আমরা স্বাগত জানাই।"
      />

      <section className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="corporate-badge-gold">
              {isBn ? "এলিটবঙ্গে কর্মজীবন" : "Life at Elitebanga"}
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
              {isBn
                ? "কর্পোরেট সংস্কৃতি ও মানবসম্পদ দর্শন"
                : "Core Culture & People Philosophy"}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {culturePillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md sm:p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2240] text-[#E5C158]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#0B2240]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#334155] text-justify">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CareersPortal />
    </>
  );
}
