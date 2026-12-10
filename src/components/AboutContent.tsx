"use client";

import Image from "next/image";
import {
  Award,
  Ban,
  Eye,
  Heart,
  HeartHandshake,
  Leaf,
  Scale,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PageHeader } from "@/components/PageHeader";
import {
  ScrollSpySidebar,
  type ScrollSpyItem,
} from "@/components/ScrollSpySidebar";
import { StageSection } from "@/components/StageSection";
import { LEADERSHIP_PROFILES, MILESTONES } from "@/data/corporate";

const LEADERSHIP_BN = [
  {
    name: "পরিচালনা পর্ষদ ও কর্পোরেট সুশাসন",
    role: "প্রাতিষ্ঠানিক তদারকি ও কৌশলগত নির্দেশনা",
    bio: "এলিটবঙ্গ গ্রুপ একটি প্রাতিষ্ঠানিক সুশাসন কাঠামোর মাধ্যমে পরিচালিত হয়, যা নৈতিক ব্যবস্থাপনা, সুশৃঙ্খল মূলধন বিনিয়োগ এবং স্বচ্ছ কর্পোরেট জবাবদিহিতায় প্রতিশ্রুতিবদ্ধ। গ্রুপের প্রতিটি কৌশলগত সিদ্ধান্তে দীর্ঘমেয়াদী টেকসই প্রবৃদ্ধি, কঠোর কমপ্লায়েন্স এবং অংশীদার ও সমাজের আস্থাকে সর্বোচ্চ অগ্রাধিকার দেওয়া হয়।",
  },
  {
    name: "অঙ্গপ্রতিষ্ঠান নির্বাহী ব্যবস্থাপনা",
    role: "পরিচালনাগত উৎকর্ষ ও দীর্ঘমেয়াদী মূল্য সৃষ্টি",
    bio: "ফুড অ্যান্ড বেভারেজ, দেশীয় কারুশিল্প ও ফ্যাশন এবং বৈশ্বিক বাণিজ্য খাতের প্রতিটি অঙ্গপ্রতিষ্ঠান দক্ষ নির্বাহী ব্যবস্থাপনা দলের নেতৃত্বে পরিচালিত হয়—যারা মান নিয়ন্ত্রণ, সাপ্লাই চেইনের নিখুঁততা, ধারাবাহিক উদ্ভাবন এবং দেশব্যাপী নির্ভরযোগ্য সেবা নিশ্চিত করেন।",
  },
];

const MILESTONES_BN = [
  {
    year: "২০২৪",
    badge: "প্রতিষ্ঠা",
    title: "এলিটবঙ্গ গ্রুপ ও খাদ্য উদ্যোগের সূচনা",
    description:
      "২০২৪ সালে পাবনায় প্রতিষ্ঠিত এলিটবঙ্গ গ্রুপ বিশুদ্ধ মসলা, মানসম্মত নিত্যপ্রয়োজনীয় পণ্য এবং উৎপত্তিস্থল থেকে সরাসরি সংগ্রহের ভিত্তিতে খাদ্য ও পানীয় খাতে কার্যক্রম শুরু করে।",
  },
  {
    year: "২০২৫",
    badge: "ব্র্যান্ড ও বাণিজ্য সম্প্রসারণ",
    title: "Jomidar ও Looklify-এর যাত্রা শুরু",
    description:
      "এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেডের অধীনে ফ্ল্যাগশিপ ভোক্তা খাদ্যপণ্য ব্র্যান্ড Jomidar আনুষ্ঠানিকভাবে বাজারে আনার পাশাপাশি Looklify-এর মাধ্যমে এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেডের আন্তঃসীমান্ত বাণিজ্য ও আন্তর্জাতিক সোর্সিং কার্যক্রমের সূচনা।",
  },
  {
    year: "২০২৬",
    badge: "ঐতিহ্যবাহী ফ্যাশন",
    title: "দেশীয় কারুশিল্প ও ফ্যাশন খাতে সম্প্রসারণ",
    description:
      "স্থানীয় কারুশিল্পীদের নৈপুণ্য উদ্‌যাপনে এলিটবঙ্গ ফ্যাশনস লিমিটেডের অধীনে Shilpalay-এর মাধ্যমে হাতে তৈরি বাংলাদেশি ঐতিহ্যবাহী পোশাক ও সমসাময়িক এথনিক ফ্যাশনে সম্প্রসারণ।",
  },
  {
    year: "২০২৭",
    badge: "ইকোসিস্টেম ও ভবিষ্যৎ সম্প্রসারণ",
    title: "গণমাধ্যম, রেস্টুরেন্ট ফ্র্যাঞ্চাইজি ও সামাজিক প্রভাব",
    description:
      "দেশব্যাপী কার্যক্রম সম্প্রসারণের পাশাপাশি Meridian Media & Communications Ltd. (The Bengal Meridian)-এর মাধ্যমে স্বাধীন ডিজিটাল সংবাদ ও গণমাধ্যম, Mamar Kettle-এর মাধ্যমে কুইক-সার্ভিস রেস্টুরেন্ট ফ্র্যাঞ্চাইজি এবং One World Hands-এর মাধ্যমে কাঠামোবদ্ধ কমিউনিটি কল্যাণে কৌশলগত উদ্যোগ এগিয়ে নেওয়া।",
  },
];

export function AboutContent() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  const navItems: ScrollSpyItem[] = [
    {
      id: "who-we-are",
      number: isBn ? "০১" : "01",
      label: isBn ? "আমরা কারা" : "Who We Are",
    },
    {
      id: "vision",
      number: isBn ? "০২" : "02",
      label: isBn ? "ভিশন, মিশন ও মূল্যবোধ" : "Vision, Mission & Values",
    },
    {
      id: "core-focus",
      number: isBn ? "০৩" : "03",
      label: isBn ? "আমাদের মূল লক্ষ্য" : "Our Core Focus",
    },
    {
      id: "leadership",
      number: isBn ? "০৪" : "04",
      label: isBn ? "নেতৃত্ব ও ব্যবস্থাপনা" : "Leadership & Management",
    },
    {
      id: "milestones",
      number: isBn ? "০৫" : "05",
      label: isBn ? "কর্পোরেট মাইলফলক" : "Corporate Milestones",
    },
  ];

  const coreValues = [
    {
      title: isBn ? "কমিউনিটির প্রতি অঙ্গীকার" : "Community Commitment",
      description: isBn
        ? "একটি দায়িত্বশীল কর্পোরেট প্রতিষ্ঠান হিসেবে আমরা কমিউনিটির ক্ষমতায়ন এবং টেকসই সামাজিক উন্নয়নে সক্রিয় ভূমিকা রাখি।"
        : "We act as a responsible corporate citizen, empowering communities and contributing to sustainable social development.",
      icon: HeartHandshake,
    },
    {
      title: isBn ? "টেকসই পরিবেশ অগ্রাধিকার" : "Sustainability First",
      description: isBn
        ? "একটি সুস্থ ও সবুজ পৃথিবীর জন্য আমরা পরিবেশ সুরক্ষা এবং প্রাকৃতিক সম্পদের দায়িত্বশীল ব্যবহারকে অগ্রাধিকার দিই।"
        : "We prioritize environmental stewardship, protecting nature’s resources for a healthier, greener planet.",
      icon: Leaf,
    },
    {
      title: isBn ? "উদ্দেশ্যমুখী প্রবৃদ্ধি" : "Purpose-Driven Growth",
      description: isBn
        ? "দায়িত্ববোধের সাথে অর্থনৈতিক সাফল্য অর্জনের মাধ্যমে আমরা এমন উদ্ভাবনী পণ্য ও সেবা পৌঁছে দিই যা সমাজের জন্য দীর্ঘমেয়াদী মূল্য সৃষ্টি করে।"
        : "We pursue economic success with responsibility, delivering innovative solutions, products, and services that create long-term value for society.",
      icon: TrendingUp,
    },
  ];

  const coreFocus = [
    {
      badge: isBn ? "লক্ষ্য ০১" : "Focus 01",
      title: isBn ? "মানুষই প্রথম" : "People First",
      description: isBn
        ? "বৈচিত্র্য, সমতা এবং পেশাগত বিকাশের মাধ্যমে কর্মীদের ক্ষমতায়ন নিশ্চিত করা।"
        : "Empowering employees through diversity, equality, and growth.",
      icon: Users,
    },
    {
      badge: isBn ? "লক্ষ্য ০২" : "Focus 02",
      title: isBn ? "গ্রাহকই সর্বদা কেন্দ্রে" : "Customers Always",
      description: isBn
        ? "সকল কার্যক্রমের কেন্দ্রে গ্রাহকদের রেখে আস্থা ও পারস্পরিক সম্মান গড়ে তোলা।"
        : "Building trust and respect by putting customers at the heart of everything.",
      icon: Heart,
    },
    {
      badge: isBn ? "লক্ষ্য ০৩" : "Focus 03",
      title: isBn ? "উৎকর্ষতা" : "Excellence",
      description: isBn
        ? "পরিকল্পিত নকশা, উদ্ভাবন এবং কঠোর কমপ্লায়েন্সের মাধ্যমে সর্বোচ্চ মান নিশ্চিত করা।"
        : "Ensuring quality by design, innovation, and strict compliance.",
      icon: Award,
    },
    {
      badge: isBn ? "লক্ষ্য ০৪" : "Focus 04",
      title: isBn ? "সততা ও নৈতিকতা" : "Integrity",
      description: isBn
        ? "সত্যবাদিতা, স্বচ্ছতা, নৈতিক মূল্যবোধ এবং সর্বোচ্চ আদর্শ চর্চা করা।"
        : "Practicing truth, transparency, morality, and the highest ethical standards.",
      icon: Scale,
    },
    {
      badge: isBn ? "লক্ষ্য ০৫" : "Focus 05",
      title: isBn ? "জিরো টলারেন্স" : "Zero Tolerance",
      description: isBn
        ? "দুর্নীতি, অনিয়ম এবং যেকোনো অনৈতিক কর্মকাণ্ডের বিরুদ্ধে আপসহীন অবস্থান বজায় রাখা।"
        : "Standing firm against corruption, malpractice, and unfair practices.",
      icon: Ban,
    },
  ];

  const activeLeadership = isBn ? LEADERSHIP_BN : LEADERSHIP_PROFILES;
  const activeMilestones = (isBn ? MILESTONES_BN : MILESTONES).filter(
    (item, index, milestones) =>
      milestones.findIndex((milestone) => milestone.year === item.year) ===
      index
  );

  return (
    <>
      <PageHeader
        badge="About Elitebanga Group"
        badgeBn="এলিটবঙ্গ গ্রুপ সম্পর্কে"
        breadcrumb="About Us"
        breadcrumbBn="আমাদের সম্পর্কে"
        title="Rooted in Heritage, Built for Generations"
        titleBn="ঐতিহ্যের শিকড়ে গাঁথা, আগামীর পথে অবিচল"
        description="Since 2024, Elitebanga Group is a diversified Bangladeshi conglomerate dedicated to building enduring enterprises anchored in trust, quality, innovation, and social welfare."
        descriptionBn="২০২৪ সাল থেকে এলিটবঙ্গ গ্রুপ আস্থা, মান, উদ্ভাবন এবং সমাজকল্যাণের ভিত্তিতে বাংলাদেশে বহুমুখী ও টেকসই শিল্প-প্রতিষ্ঠান গড়ে তুলছে।"
        backgroundImage="/images/hero-heritage.jpg"
        showProfileButton
      />

      <section className="bg-[#F4F7FA] py-12 lg:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          <ScrollSpySidebar
            title={isBn ? "আমাদের সম্পর্কে" : "About Us"}
            items={navItems}
          />

          <div className="lg:col-span-9">
            {/* Stage 01 — Who We Are */}
            <StageSection id="who-we-are" defaultVisible>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <span className="corporate-badge-gold">
                  {isBn ? "০১ · আমরা কারা" : "01 · Who We Are"}
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "আস্থা, মান ও উদ্ভাবনের ভিত্তিতে স্থায়ী উত্তরাধিকার নির্মাণ"
                    : "Building an Enduring Legacy of Trust, Quality & Innovation"}
                </h2>

                <div className="mt-6 space-y-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                  {isBn ? (
                    <>
                      <p>
                        ২০২৪ সালে পাবনায় প্রতিষ্ঠিত এলিটবঙ্গ গ্রুপের যাত্রা
                        শুরু হয় একটি সুস্পষ্ট ও উদ্দেশ্যনিষ্ঠ লক্ষ্য নিয়ে—
                        বাংলাদেশি উদ্যোগকে সম্মান জানানো, দৈনন্দিন পণ্যের
                        মানোন্নয়ন করা এবং সময়ের পরীক্ষায় উত্তীর্ণ বিশ্বস্ত
                        ব্র্যান্ড গড়ে তোলা। বিশুদ্ধ ও খাঁটি খাদ্যপণ্যে
                        নিবেদিত একটি উদ্যোগ থেকে প্রতিষ্ঠানটি ধারাবাহিকভাবে
                        বহুখাতভিত্তিক শিল্পগোষ্ঠীতে বিকশিত হয়েছে।
                      </p>
                      <p>
                        বর্তমানে এলিটবঙ্গ গ্রুপ খাদ্য ও পানীয়, দেশীয়
                        কারুশিল্প ও ফ্যাশন, বৈশ্বিক বাণিজ্য, মিডিয়া ও যোগাযোগ
                        এবং রেস্টুরেন্ট ফ্র্যাঞ্চাইজিং খাতে কার্যক্রম
                        পরিচালনা করছে। প্রথম দিন থেকেই আমরা বিশ্বাস করি,
                        ব্যবসা কেবল বাণিজ্যিক প্রবৃদ্ধির মাধ্যম নয়—এটি
                        কমিউনিটির ক্ষমতায়ন, টেকসই কর্মসংস্থান এবং ইতিবাচক
                        সামাজিক রূপান্তরের চালিকাশক্তি।
                      </p>
                      <p>
                        আস্থা, মান, উদ্ভাবন ও সমাজকল্যাণ—এই চারটি মূল
                        স্তম্ভের ওপর দাঁড়িয়ে আমরা প্রযুক্তিনির্ভর কার্যক্রম,
                        আধুনিক উৎপাদন সক্ষমতা এবং পরিবেশসচেতন চর্চায় বিনিয়োগ
                        করছি, যাতে বাংলাদেশি উৎকর্ষকে বিশ্বমঞ্চে তুলে ধরা
                        যায়।
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        Founded in 2024 in Pabna, Elitebanga Group began with a
                        clear, purposeful ambition—to honor Bangladeshi
                        enterprise, elevate everyday quality standards, and
                        build trusted brands that stand the test of time. What
                        started as a focused initiative in pure, authentic food
                        essentials has steadily evolved into a diversified
                        multi-sector conglomerate.
                      </p>
                      <p>
                        Today, Elitebanga Group operates across Food &amp;
                        Beverage, Artisanal Fashion, Global Trade, Media &amp;
                        Communications, and Restaurant Franchising. From day
                        one, we have believed that enterprise is not merely
                        about commercial growth—it is a catalyst for community
                        empowerment, sustainable employment, and positive
                        social transformation.
                      </p>
                      <p>
                        Standing on four core pillars—Trust, Quality,
                        Innovation, and Social Welfare—we are investing in
                        technology-driven operations, modern production
                        capabilities, and eco-conscious practices to carry
                        Bangladeshi excellence onto the global stage.
                      </p>
                    </>
                  )}
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-4">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      {isBn ? "মূল স্তম্ভসমূহ" : "FOUNDATIONAL PILLARS"}
                    </p>
                    <p className="mt-1 font-heading text-sm font-bold text-[#0B2240]">
                      {isBn
                        ? "আস্থা, মান, উদ্ভাবন ও সমাজকল্যাণ"
                        : "Trust, Quality, Innovation & Social Welfare"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-4">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      {isBn ? "চূড়ান্ত লক্ষ্য" : "ULTIMATE AMBITION"}
                    </p>
                    <p className="mt-1 font-heading text-sm font-bold text-[#0B2240]">
                      {isBn
                        ? "বিশ্বমঞ্চে বাংলাদেশের সুনাম প্রতিষ্ঠা"
                        : "Establishing Bangladeshi Excellence Globally"}
                    </p>
                  </div>
                </div>
              </article>
            </StageSection>

            {/* Stage 02 — Vision, Mission & Values */}
            <StageSection id="vision">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <span className="corporate-badge-gold">
                  {isBn
                    ? "০২ · ভিশন, মিশন ও মূল্যবোধ"
                    : "02 · Vision, Mission & Values"}
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "দীর্ঘমেয়াদী সাফল্যের মূলনীতি"
                    : "Guiding Principles for Long-Term Value"}
                </h2>

                <div className="mt-7 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2">
                  <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-6">
                    <div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                        <Eye className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2240]">
                        {isBn ? "আমাদের ভিশন" : "Our Vision"}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                        {isBn
                          ? "মানুষের জীবনমান উন্নয়ন ও কল্যাণ নিশ্চিত করার মাধ্যমে সমাজে দীর্ঘস্থায়ী মূল্য ও ইতিবাচক প্রভাব সৃষ্টি করা—এবং বাংলাদেশের সর্বাধিক প্রশংসিত ও অগ্রসরমান বৈশ্বিক শিল্পগোষ্ঠীতে পরিণত হওয়া।"
                          : "Our vision is to create lasting value and a positive impact in society by improving quality of life and ensuring people’s well-being — and to be Bangladesh’s most admired and progressive global conglomerate."}
                      </p>
                    </div>
                  </div>

                  <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-6">
                    <div>
                      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                        <Target className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2240]">
                        {isBn ? "আমাদের মিশন" : "Our Mission"}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                        {isBn
                          ? "সমাজের বৃহত্তর কল্যাণে উচ্চমানের, উদ্ভাবনী ও সাশ্রয়ী পণ্য ও সেবা উদ্ভাবন ও সরবরাহে পরিচালনাগত উৎকর্ষ অর্জনের মাধ্যমে আমাদের জাতির ঐতিহ্য সমুন্নত রাখা।"
                          : "Our mission is to uphold the heritage of our nation by achieving operational excellence in developing and delivering high-quality, innovative, and affordable products and services for the greater welfare of society."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-7">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-heading text-lg font-bold text-[#0B2240]">
                      {isBn ? "আমাদের মূল্যবোধ" : "Our Values"}
                    </h3>
                    <span className="corporate-badge">
                      {isBn ? "৩টি স্তম্ভ" : "3 Pillars"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-3">
                    {coreValues.map((val) => {
                      const Icon = val.icon;
                      return (
                        <div
                          key={val.title}
                          className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA]/70 p-5"
                        >
                          <div>
                            <div className="flex items-center gap-2.5">
                              <Icon
                                className="h-4 w-4 shrink-0 text-[#C59B27]"
                                aria-hidden="true"
                              />
                              <h4 className="font-heading text-sm font-bold text-[#0B2240]">
                                {val.title}
                              </h4>
                            </div>
                            <p className="mt-2.5 text-xs leading-relaxed text-[#334155] text-justify">
                              {val.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            </StageSection>

            {/* Stage 03 — Our Core Focus (5 Exact Pillars) */}
            <StageSection id="core-focus">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <span className="corporate-badge-gold">
                  {isBn ? "০৩ · আমাদের মূল লক্ষ্য" : "03 · Our Core Focus"}
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "আমাদের কার্যক্রমের পাঁচটি মূল অগ্রাধিকার"
                    : "Five Core Focus Pillars"}
                </h2>

                <div className="mt-7 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {coreFocus.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 transition-colors hover:border-[#C59B27]"
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="corporate-badge-gold">
                              {item.badge}
                            </span>
                            <Icon
                              className="h-5 w-5 text-[#0B2240]/60"
                              aria-hidden="true"
                            />
                          </div>
                          <h3 className="mt-4 font-heading text-base font-bold text-[#0B2240]">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </article>
            </StageSection>

            {/* Stage 04 — Leadership & Management */}
            <StageSection id="leadership">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <span className="corporate-badge-gold">
                  {isBn
                    ? "০৪ · নেতৃত্ব ও ব্যবস্থাপনা"
                    : "04 · Leadership & Management"}
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "প্রাতিষ্ঠানিক সুশাসন ও নির্বাহী ব্যবস্থাপনা"
                    : "Institutional Governance & Executive Stewardship"}
                </h2>

                <div className="mt-7 grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F7FA] md:grid-cols-[minmax(220px,0.7fr)_1.3fr]">
                  <div className="relative min-h-72 border-b-4 border-[#C59B27] bg-[#0B2240] md:min-h-[22rem] md:border-b-0 md:border-r-4">
                    <Image
                      src="/images/ebg_chairman_photo.JPG"
                      alt={
                        isBn
                          ? "শোহান হোসেন আলফাজ, প্রতিষ্ঠাতা ও চেয়ারম্যান"
                          : "Shohan Hossain Alfaz, Founder & Chairman"
                      }
                      fill
                      unoptimized
                      sizes="(min-width: 768px) 320px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <span className="corporate-badge-gold self-start">
                      {isBn ? "প্রতিষ্ঠাতা ও চেয়ারম্যান" : "Founder & Chairman"}
                    </span>
                    <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240]">
                      {isBn ? "শোহান হোসেন আলফাজ" : "Shohan Hossain Alfaz"}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#334155] text-justify sm:text-[15px]">
                      {isBn
                        ? "শোহান হোসেন আলফাজ এলিটবঙ্গ গ্রুপের প্রতিষ্ঠাতা ও চেয়ারম্যান। তিনি গ্রুপের দীর্ঘমেয়াদি কৌশলগত দৃষ্টিভঙ্গি, প্রাতিষ্ঠানিক সম্প্রসারণ এবং বহুখাতভিত্তিক সুশাসনে নেতৃত্ব দিচ্ছেন। ২০২৪ সালে দৃঢ় প্রত্যয়, দূরদৃষ্টি ও সুশৃঙ্খল বাস্তবায়নের মাধ্যমে গ্রুপটি প্রতিষ্ঠার পর থেকে তিনি খাদ্য ও পানীয়, দেশীয় কারুশিল্প ও ফ্যাশন, বৈশ্বিক বাণিজ্য, মিডিয়া ও যোগাযোগ এবং রেস্টুরেন্ট ফ্র্যাঞ্চাইজিং খাতে এর প্রবৃদ্ধির দিকনির্দেশনা দিয়েছেন। তাঁর নেতৃত্বে এলিটবঙ্গ গ্রুপ সততা, পরিচালনাগত উৎকর্ষ ও ভোক্তার আস্থার ভিত্তিতে এগিয়ে চলেছে—কমিউনিটির জন্য স্থায়ী সুযোগ সৃষ্টি এবং প্রজন্মের পর প্রজন্মের জন্য একটি মর্যাদাপূর্ণ বাংলাদেশি প্রতিষ্ঠান গড়ে তোলার লক্ষ্যে।"
                        : "Shohan Hossain Alfaz is the Founder & Chairman of Elitebanga Group, leading the conglomerate's long-term strategic vision, institutional expansion, and multi-sector governance. Establishing the Group in 2024 with conviction, foresight, and disciplined execution, he has guided its growth across Food & Beverage, Artisanal Fashion, Global Trade, Media & Communications, and Restaurant Franchising. Under his stewardship, Elitebanga Group remains anchored in integrity, operational excellence, and consumer trust—striving to create lasting opportunities for communities and build a respected Bangladeshi enterprise for generations to come."}
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2">
                  {activeLeadership.map((leader) => (
                    <div
                      key={leader.name}
                      className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-6"
                    >
                      <div>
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
                    </div>
                  ))}
                </div>
              </article>
            </StageSection>

            {/* Stage 05 — Corporate Milestones (2024–2027 Roadmap) */}
            <StageSection id="milestones">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <span className="corporate-badge-gold">
                  {isBn
                    ? "০৫ · কর্পোরেট মাইলফলক"
                    : "05 · Corporate Milestones"}
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "আমাদের অগ্রযাত্রার রোডম্যাপ (২০২৪–২০২৭)"
                    : "Our Growth Roadmap (2024–2027)"}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#334155] sm:text-[15px]">
                  {isBn
                    ? "২০২৪ সাল থেকে এলিটবঙ্গ গ্রুপ ব্যবসার প্রতিটি ক্ষেত্রে মান, উদ্ভাবন এবং আস্থাকে নতুন উচ্চতায় নিয়ে যাওয়ার দৃঢ় প্রত্যয়ে এগিয়ে চলেছে।"
                    : "Since 2024, Elitebanga Group has pursued a bold vision to redefine quality, innovation, and trust in every sphere of business."}
                </p>

                <div className="mt-7 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2">
                  {activeMilestones.map((item) => (
                    <div
                      key={item.year}
                      className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 transition-colors hover:border-[#C59B27]"
                    >
                      <div>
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
                    </div>
                  ))}
                </div>
              </article>
            </StageSection>
          </div>
        </div>
      </section>
    </>
  );
}
