"use client";

import {
  Compass,
  Cpu,
  Eye,
  Globe2,
  Landmark,
  Layers,
  Shield,
  Target,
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
    name: "পরিচালনা পর্ষদ ও গ্রুপ এক্সিকিউটিভ কাউন্সিল",
    role: "কর্পোরেট সুশাসন ও কৌশলগত মূলধন ব্যবস্থাপনা",
    bio: "এলিটবঙ্গ গ্রুপ একটি অভিজ্ঞ নির্বাহী পর্ষদের মাধ্যমে পরিচালিত হয়, যারা সুশৃঙ্খল মূলধন বিনিয়োগ, প্রাতিষ্ঠানিক স্বচ্ছতা এবং দীর্ঘমেয়াদী মূল্য সৃষ্টিতে প্রতিশ্রুতিবদ্ধ। প্রতিটি অঙ্গপ্রতিষ্ঠান নিজস্ব পরিচালনায় স্বতন্ত্র দক্ষতার পাশাপাশি কেন্দ্রীয় অডিট ও কমপ্লায়েন্স কাঠামোর আওতায় কাজ করে।",
  },
  {
    name: "অঙ্গপ্রতিষ্ঠান ব্যবস্থাপনা নেতৃত্ব",
    role: "বিভাগীয় পরিচালনা ও পার্টনার প্রবৃদ্ধি",
    bio: "আমাদের অঙ্গপ্রতিষ্ঠানের নেতৃত্ববৃন্দ খাদ্য প্রক্রিয়াকরণ, বাংলাদেশের ঐতিহ্যবাহী বস্ত্র ও তাঁতশিল্প এবং আন্তর্জাতিক ক্রস-বর্ডার বাণিজ্যে গভীর অভিজ্ঞতাসম্পন্ন—যার ফলে প্রতিটি ব্র্যান্ড মান ও নির্ভরযোগ্যতায় অগ্রগামী।",
  },
];

const MILESTONES_BN = [
  {
    year: "২০২১",
    badge: "প্রতিষ্ঠা",
    title: "এলিটবঙ্গ গ্রুপ প্রতিষ্ঠা",
    description:
      "সুশৃঙ্খল কর্পোরেট সুশাসন ও মানসম্মত উৎপাদনের মাধ্যমে দেশীয় ঐতিহ্যবাহী বাণিজ্যকে আধুনিক রূপ দিতে ঢাকায় যাত্রা শুরু।",
  },
  {
    year: "২০২২",
    badge: "ঐতিহ্য ও ভোক্তাপণ্য",
    title: "শিল্পালয় ও জমিদার সাপ্লাই চেইন সূচনা",
    description:
      "এলিটবঙ্গ ফ্যাশনস লিমিটেডের অধীনে শিল্পালয়ের পাঞ্জাবি কালেকশন উন্মোচন এবং জমিদারের জন্য সরাসরি কৃষি সোর্সিং নেটওয়ার্ক স্থাপন।",
  },
  {
    year: "২০২৪",
    badge: "গ্লোবাল ট্রেড",
    title: "এলিটবঙ্গ গ্লোবাল ট্রেড ও Looklify চালু",
    description:
      "আন্তর্জাতিক সোর্সিং ও ক্রস-বর্ডার ই-কমার্স সম্প্রসারণে Looklify প্ল্যাটফর্ম চালু করে বিশ্ববাজারের সাথে সংযোগ স্থাপন।",
  },
  {
    year: "২০২৫–২০২৬",
    badge: "সম্প্রসারণ ও কল্যাণ",
    title: "দেশব্যাপী বিটুবি সম্প্রসারণ ও One World Hands",
    description:
      "সকল অঙ্গপ্রতিষ্ঠানের দেশব্যাপী ডিস্ট্রিবিউশন ত্বরান্বিত করার পাশাপাশি One World Hands-এর মাধ্যমে দ্বিভাষিক কমিউনিটি উন্নয়ন কার্যক্রম সম্প্রসারণ।",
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
      title: isBn ? "প্রাতিষ্ঠানিক সততা" : "Institutional Integrity",
      description: isBn
        ? "প্রতিটি অঙ্গপ্রতিষ্ঠানে স্বচ্ছ আর্থিক প্রতিবেদন, নৈতিক সোর্সিং এবং জবাবদিহিমূলক কর্পোরেট সুশাসন।"
        : "Transparent financial reporting, ethical sourcing, and accountable corporate governance across every subsidiary.",
      icon: Shield,
    },
    {
      title: isBn ? "ঐতিহ্য সংরক্ষণ" : "Heritage Stewardship",
      description: isBn
        ? "বাংলার খাঁটি রন্ধন ও বস্ত্রশিল্পের ঐতিহ্য অক্ষুণ্ণ রেখে আধুনিক মানদণ্ডে উন্নীত করা।"
        : "Preserving authentic Bangladeshi culinary and textile traditions while elevating them to modern quality benchmarks.",
      icon: Landmark,
    },
    {
      title: isBn ? "পরিচালনাগত নিখুঁততা" : "Operational Precision",
      description: isBn
        ? "তথ্যনির্ভর সাপ্লাই চেইন, ব্যাচ-ভিত্তিক মান যাচাই এবং সুশৃঙ্খল আর্থিক ব্যবস্থাপনা।"
        : "Data-driven supply chains, batch-level quality assurance, and disciplined financial governance across every concern.",
      icon: Cpu,
    },
    {
      title: isBn ? "সম্মিলিত সমৃদ্ধি" : "Shared Prosperity",
      description: isBn
        ? "দেশজুড়ে কৃষক, তাঁতশিল্পী, কর্মী ও অংশীদার কমিউনিটির জন্য টেকসই জীবিকা সৃষ্টি।"
        : "Creating sustainable livelihoods for farmers, weavers, employees, and partner communities nationwide.",
      icon: Users,
    },
  ];

  const coreFocus = [
    {
      badge: isBn ? "লক্ষ্য ০১" : "Focus 01",
      title: isBn
        ? "ঐতিহ্যনির্ভর ব্র্যান্ড নির্মাণ"
        : "Heritage-to-Market Brand Building",
      description: isBn
        ? "বাংলার ঐতিহ্যবাহী খাদ্যপণ্য এবং হস্তশিল্পের পাঞ্জাবিকে দেশ ও প্রবাসের আস্থার ব্র্যান্ডে রূপান্তর করা।"
        : "Transforming culturally rooted Bangladeshi categories—traditional food staples and handcrafted Panjabis—into trusted national and diaspora brands.",
      icon: Layers,
    },
    {
      badge: isBn ? "লক্ষ্য ০২" : "Focus 02",
      title: isBn
        ? "ক্রস-বর্ডার বাণিজ্য অবকাঠামো"
        : "Cross-Border Trade Infrastructure",
      description: isBn
        ? "Looklify-এর মাধ্যমে আধুনিক আন্তর্জাতিক সোর্সিং, ই-কমার্স ও দ্রুত সরবরাহ ব্যবস্থা সম্প্রসারণ।"
        : "Expanding Bangladesh's commercial connectivity through Looklify's modern international sourcing, e-commerce merchandising, and fulfillment workflows.",
      icon: Globe2,
    },
    {
      badge: isBn ? "লক্ষ্য ০৩" : "Focus 03",
      title: isBn
        ? "মান নিয়ন্ত্রণ ও সরবরাহ উৎকর্ষতা"
        : "Quality Assurance & Supply Excellence",
      description: isBn
        ? "আন্তর্জাতিক মানদণ্ড অনুযায়ী পণ্য যাচাই, স্বচ্ছ কাঁচামাল সংগ্রহ এবং নির্ভরযোগ্য দেশব্যাপী ডিস্ট্রিবিউশন।"
        : "Enforcing rigorous ISO-aligned quality benchmarks, traceable agricultural and textile procurement, and dependable nationwide distribution.",
      icon: Cpu,
    },
    {
      badge: isBn ? "লক্ষ্য ০৪" : "Focus 04",
      title: isBn
        ? "পরিমাপযোগ্য সামাজিক ও পরিবেশগত প্রভাব"
        : "Measurable Social & Environmental Impact",
      description: isBn
        ? "One World Hands-এর মাধ্যমে কমিউনিটি কল্যাণ, পরিবেশবান্ধব প্যাকেজিং এবং নিরাপদ কর্মক্ষেত্র নিশ্চিত করা।"
        : "Embedding community upliftment via One World Hands alongside responsible packaging, artisan welfare, and safe workplaces across all concerns.",
      icon: Compass,
    },
  ];

  const activeLeadership = isBn ? LEADERSHIP_BN : LEADERSHIP_PROFILES;
  const activeMilestones = isBn ? MILESTONES_BN : MILESTONES;

  return (
    <>
      <PageHeader
        badge="About Elitebanga Group"
        badgeBn="এলিটবঙ্গ গ্রুপ সম্পর্কে"
        breadcrumb="About Us"
        breadcrumbBn="আমাদের সম্পর্কে"
        title="Bridging Local Heritage with Global Enterprise"
        titleBn="দেশীয় ঐতিহ্যের সাথে বৈশ্বিক বাণিজ্যের মেলবন্ধন"
        description="Elitebanga Group is a diversified Bangladeshi conglomerate established to build generational enterprises anchored in operational discipline, quality assurance, and community stewardship."
        descriptionBn="এলিটবঙ্গ গ্রুপ বাংলাদেশের একটি বহুমুখী শিল্পগোষ্ঠী—যা প্রাতিষ্ঠানিক শৃঙ্খলা, মান নিয়ন্ত্রণ এবং সামাজিক দায়বদ্ধতার ভিত্তিতে দীর্ঘস্থায়ী প্রতিষ্ঠান গড়ে তুলছে।"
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
                    ? "কর্পোরেট পরিচিতি ও শিল্পগোষ্ঠীর দর্শন"
                    : "Corporate Story & Conglomerate Ethos"}
                </h2>

                <div className="mt-6 space-y-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                  {isBn ? (
                    <>
                      <p>
                        দেশীয় ঐতিহ্যকে সম্মান জানিয়ে আধুনিক বৈশ্বিক মানদণ্ডে
                        প্রতিযোগিতামূলক প্রতিষ্ঠান গড়ে তোলার সুস্পষ্ট লক্ষ্য নিয়ে
                        ঢাকায় প্রতিষ্ঠিত হয় <strong>এলিটবঙ্গ গ্রুপ</strong>।
                        কৌশলগত হোল্ডিং ও পরিচালনা কেন্দ্র হিসেবে গ্রুপটি খাদ্য ও
                        পানীয়, ঐতিহ্যবাহী ফ্যাশন এবং গ্লোবাল ট্রেড—এই তিনটি মূল
                        অঙ্গপ্রতিষ্ঠানকে একসূত্রে সংযুক্ত করেছে।
                      </p>
                      <p>
                        বিচ্ছিন্নভাবে ব্যবসা পরিচালনার পরিবর্তে এলিটবঙ্গ গ্রুপ
                        সমন্বিত সক্ষমতায় বিশ্বাসী।{" "}
                        <strong className="font-semibold text-[#0B2240]">
                          জমিদার (Jomidar)
                        </strong>{" "}
                        এবং{" "}
                        <strong className="font-semibold text-[#0B2240]">
                          শিল্পালয় (Shilpalay)
                        </strong>
                        -এর কৃষি ও তাঁতশিল্পের সরবরাহ নেটওয়ার্ক{" "}
                        <strong className="font-semibold text-[#0B2240]">
                          Looklify
                        </strong>
                        -এর আন্তর্জাতিক বাণিজ্য অবকাঠামোর সাথে সম্মিলিতভাবে কাজ
                        করে।
                      </p>
                      <p>
                        আমাদের প্রতিটি ব্যবসায়িক সাফল্যের সাথে যুক্ত রয়েছে{" "}
                        <strong className="font-semibold text-[#0B2240]">
                          One World Hands
                        </strong>
                        -এর মাধ্যমে দীর্ঘমেয়াদী সামাজিক দায়বদ্ধতা—যা দেশজুড়ে
                        মর্যাদাপূর্ণ কর্মসংস্থান ও টেকসই কমিউনিটি গঠনে ভূমিকা
                        রাখছে।
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        Elitebanga Group was founded in Dhaka with a clear
                        institutional mandate: to build enduring Bangladeshi
                        enterprises that honor local heritage while competing at
                        modern global standards. Serving as a strategic holding
                        and operational hub, the Group connects three core
                        operating subsidiaries across Food &amp; Beverage,
                        Artisanal Fashions, and Global Trade.
                      </p>
                      <p>
                        Rather than operating fragmented ventures, Elitebanga
                        Group compounds capability across its ecosystem. Supply
                        chains cultivated for{" "}
                        <strong className="font-semibold text-[#0B2240]">
                          Jomidar
                        </strong>{" "}
                        and{" "}
                        <strong className="font-semibold text-[#0B2240]">
                          Shilpalay
                        </strong>{" "}
                        work hand-in-hand with the cross-border commercial
                        infrastructure of{" "}
                        <strong className="font-semibold text-[#0B2240]">
                          Looklify
                        </strong>{" "}
                        under unified corporate stewardship and institutional
                        discipline.
                      </p>
                      <p>
                        Every commercial milestone is paired with a long-term
                        commitment to social upliftment through{" "}
                        <strong className="font-semibold text-[#0B2240]">
                          One World Hands
                        </strong>
                        , ensuring our growth creates dignified livelihoods,
                        transparent B2B partnerships, and resilient communities
                        nationwide.
                      </p>
                    </>
                  )}
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-4">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      {isBn ? "সুশাসন কাঠামো" : "Governance Model"}
                    </p>
                    <p className="mt-1 font-heading text-sm font-bold text-[#0B2240]">
                      {isBn
                        ? "কেন্দ্রীয় অর্থ ব্যবস্থাপনা ও প্রাতিষ্ঠানিক অডিট"
                        : "Centralized Treasury & Institutional Audit"}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-4">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      {isBn ? "অংশীদার প্রতিশ্রুতি" : "Partner Promise"}
                    </p>
                    <p className="mt-1 font-heading text-sm font-bold text-[#0B2240]">
                      {isBn
                        ? "দীর্ঘমেয়াদী বিটুবি ও ভোক্তা নির্ভরযোগ্যতা"
                        : "Generational B2B & Consumer Reliability"}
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

                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                      <Eye className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2240]">
                      {isBn ? "আমাদের ভিশন" : "Our Vision"}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                      {isBn
                        ? "ঐতিহ্যনির্ভর ব্র্যান্ড, পরিচালনাগত উৎকর্ষতা এবং নীতিবান সামাজিক অবদানের জন্য দেশীয় ও আন্তর্জাতিক বাজারে একটি আদর্শ বাংলাদেশি শিল্পগোষ্ঠী হিসেবে স্বীকৃতি অর্জন।"
                        : "To be a benchmark Bangladeshi conglomerate recognized across regional and global markets for heritage-rooted brands, operational excellence, and principled social impact."}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B2240] text-[#E5C158]">
                      <Target className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2240]">
                      {isBn ? "আমাদের মিশন" : "Our Mission"}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#334155] text-justify">
                      {isBn
                        ? "স্বচ্ছ সুশাসন, আধুনিক লজিস্টিকস এবং অন্তর্ভুক্তিমূলক প্রবৃদ্ধির মাধ্যমে অংশীদার, কারুশিল্পী ও কমিউনিটির জন্য উচ্চ-আস্থার প্রতিষ্ঠান গড়ে তোলা।"
                        : "To build high-trust consumer and B2B enterprises powered by transparent governance, modern logistics, and inclusive growth for our partners, artisans, and communities."}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-7">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-heading text-lg font-bold text-[#0B2240]">
                      {isBn
                        ? "কর্পোরেট মূল মূল্যবোধ"
                        : "Core Corporate Values"}
                    </h3>
                    <span className="corporate-badge">
                      {isBn ? "৪টি স্তম্ভ" : "4 Pillars"}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {coreValues.map((val) => {
                      const Icon = val.icon;
                      return (
                        <div
                          key={val.title}
                          className="rounded-xl border border-slate-200 bg-[#F4F7FA]/70 p-5"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon
                              className="h-4 w-4 shrink-0 text-[#C59B27]"
                              aria-hidden="true"
                            />
                            <h4 className="font-heading text-sm font-bold text-[#0B2240]">
                              {val.title}
                            </h4>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                            {val.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            </StageSection>

            {/* Stage 03 — Our Core Focus */}
            <StageSection id="core-focus">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <span className="corporate-badge-gold">
                  {isBn ? "০৩ · আমাদের মূল লক্ষ্য" : "03 · Our Core Focus"}
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn
                    ? "বাস্তবায়নের চারটি কৌশলগত স্তম্ভ"
                    : "Four Strategic Pillars of Execution"}
                </h2>

                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {coreFocus.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 transition-colors hover:border-[#C59B27]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="corporate-badge-gold">
                            {item.badge}
                          </span>
                          <Icon
                            className="h-5 w-5 text-[#0B2240]/50"
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="mt-4 font-heading text-base font-bold text-[#0B2240]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#334155] text-justify">
                          {item.description}
                        </p>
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
                    ? "আমাদের অঙ্গপ্রতিষ্ঠানে নির্বাহী নেতৃত্ব"
                    : "Executive Stewardship Across Our Concerns"}
                </h2>

                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {activeLeadership.map((leader) => (
                    <div
                      key={leader.name}
                      className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6"
                    >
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
                  ))}
                </div>
              </article>
            </StageSection>

            {/* Stage 05 — Corporate Milestones */}
            <StageSection id="milestones">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:p-10">
                <span className="corporate-badge-gold">
                  {isBn
                    ? "০৫ · কর্পোরেট মাইলফলক"
                    : "05 · Corporate Milestones"}
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                  {isBn ? "আমাদের অগ্রযাত্রার ধারাবাহিকতা" : "Our Growth Trajectory"}
                </h2>

                <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {activeMilestones.map((item) => (
                    <div
                      key={item.year}
                      className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-6 transition-colors hover:border-[#C59B27]"
                    >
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
