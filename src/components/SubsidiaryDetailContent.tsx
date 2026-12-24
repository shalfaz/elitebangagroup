"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Mail,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { SubsidiaryDetail } from "@/data/corporate";

interface SubsidiaryBnTranslation {
  companyName: string;
  statusBadge: string;
  categoryBadge: string;
  companyTagline: string;
  companyOverview: string[];
  keyOperations: string[];
  metrics: { label: string; value: string }[];
  brand: {
    name: string;
    tagline: string;
    story: string[];
    offerings: string[];
  };
}

const SUBSIDIARY_BN: Record<string, SubsidiaryBnTranslation> = {
  "food-and-beverage": {
    companyName: "এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেড",
    statusBadge: "পরিচালনাধীন অঙ্গপ্রতিষ্ঠান",
    categoryBadge: "খাদ্য ও পানীয়",
    companyTagline:
      "বাংলার ঐতিহ্যবাহী রন্ধনশিল্পকে আধুনিক জাতীয় খাদ্য-নিরাপত্তা মানদণ্ডে উন্নীত করা।",
    companyOverview: [
      "এলিটবঙ্গ ফুড অ্যান্ড বেভারেজ লিমিটেড হলো এলিটবঙ্গ গ্রুপের প্রধান ভোগ্যপণ্য উৎপাদন ও বিতরণকারী অঙ্গপ্রতিষ্ঠান। বাংলাদেশের সমৃদ্ধ কৃষি ঐতিহ্যের সাথে আধুনিক স্বাস্থ্যসম্মত প্রক্রিয়াকরণের সমন্বয় ঘটাতে প্রতিষ্ঠানটি দেশের প্রধান কৃষি অঞ্চলগুলোর সমবায় চাষিদের সাথে সরাসরি কাজ করে—যাতে শতভাগ বিশুদ্ধ ও ভেজালমুক্ত উপাদান নিশ্চিত হয়।",
      "আন্তর্জাতিক মানদণ্ডের (ISO-aligned) গুণগত মান নিয়ন্ত্রণ এবং সুশৃঙ্খল সাপ্লাই চেইন ব্যবস্থাপনার মাধ্যমে প্রতিষ্ঠানটি দেশব্যাপী খুচরা বাজার, সুপারশপ, আঞ্চলিক পাইকারি পরিবেশক এবং প্রাতিষ্ঠানিক (HoReCa) ক্রেতাদের কাছে নির্ভরযোগ্য খাদ্যপণ্য সরবরাহ করছে।",
    ],
    keyOperations: [
      "সরাসরি উৎপাদক পর্যায় থেকে কৃষি উপাদান সংগ্রহ ও কৃষক সমবায় অংশীদারিত্ব",
      "আধুনিক স্বাস্থ্যসম্মত প্রক্রিয়াকরণ, বাছাই এবং আর্দ্রতা-নিরোধক প্যাকেজিং",
      "দেশব্যাপী জেনারেল ট্রেড, সুপারমার্কেট ও প্রাতিষ্ঠানিক বিতরণ নেটওয়ার্ক",
      "ব্যাচ-ভিত্তিক কঠোর মান পরীক্ষা ও সংরক্ষণ ব্যবস্থাপনা",
    ],
    metrics: [
      { label: "ফ্ল্যাগশিপ ব্র্যান্ড", value: "জমিদার (Jomidar)" },
      { label: "মানদণ্ড", value: "ISO-Aligned QA" },
      { label: "সরবরাহ চ্যানেল", value: "দেশব্যাপী বিটুবি ও খুচরা" },
    ],
    brand: {
      name: "জমিদার (Jomidar)",
      tagline: "প্রতিটি আধুনিক রান্নাঘরের জন্য বাংলার চিরায়ত বিশুদ্ধ স্বাদ।",
      story: [
        "বাঙালির চিরচেনা আতিথেয়তা ও ঐতিহ্যবাহী স্বাদের ঐতিহ্যকে ধারণ করে গড়ে উঠেছে জমিদার। আধুনিক পরিবারের পরিচ্ছন্নতা, পুষ্টি ও সুবিধার সর্বোচ্চ চাহিদা পূরণ করে দেশীয় খাঁটি স্বাদ অক্ষুণ্ণ রাখাই জমিদারের লক্ষ্য।",
        "খাঁটি একক-উৎস মসলা ও নিত্যপ্রয়োজনীয় রান্নার উপকরণ থেকে শুরু করে ঐতিহ্যবাহী পানীয় পর্যন্ত—প্রতিটি পণ্যে রয়েছে এলিটবঙ্গ গ্রুপের বিশুদ্ধতার অঙ্গীকার।",
      ],
      offerings: [
        "বিশুদ্ধ একক-উৎস ও মিশ্র ঐতিহ্যবাহী মসলা",
        "নিত্যপ্রয়োজনীয় রান্নার উপকরণ ও খাদ্যশস্য",
        "ঐতিহ্যবাহী সতেজ পানীয় ও ফুড মিক্স",
        "প্রাতিষ্ঠানিক ও বাল্ক HoReCa প্যাকেজিং",
      ],
    },
  },
  fashions: {
    companyName: "এলিটবঙ্গ ফ্যাশনস লিমিটেড",
    statusBadge: "পরিচালনাধীন অঙ্গপ্রতিষ্ঠান",
    categoryBadge: "ফ্যাশন ও পোশাক",
    companyTagline:
      "বাংলার নিপুণ বস্ত্র ও তাঁতশিল্পের সাথে আধুনিক টেইলরিংয়ের অনন্য সংমিশ্রণ।",
    companyOverview: [
      "এলিটবঙ্গ ফ্যাশনস লিমিটেড হলো গ্রুপের পোশাক ডিজাইন, কারুশিল্প সোর্সিং এবং ঐতিহ্যবাহী ফ্যাশন অঙ্গপ্রতিষ্ঠান। বাংলাদেশের শতবর্ষী তাঁত ঐতিহ্যকে সামনে রেখে দক্ষ তাঁতশিল্পী ও আধুনিক টেইলরিং স্টুডিওর সমন্বয়ে প্রতিষ্ঠানটি প্রিমিয়াম ঐতিহ্যবাহী পোশাক তৈরি করে।",
      "নিজস্ব ডিজাইন থেকে শুরু করে সরাসরি গ্রাহকের কাছে পৌঁছে দেওয়ার সমন্বিত ব্যবস্থার মাধ্যমে এলিটবঙ্গ ফ্যাশনস লিমিটেড দেশ ও প্রবাসের রুচিশীল ক্রেতাদের কাছে বাংলার আভিজাত্য তুলে ধরছে।",
    ],
    keyOperations: [
      "বাংলাদেশের ঐতিহ্যবাহী তাঁত ও বুনন ক্লাস্টারের সাথে সরাসরি অংশীদারিত্ব",
      "নিজস্ব টেক্সটাইল ডিজাইন, প্যাটার্ন ইঞ্জিনিয়ারিং এবং নিখুঁত ফিনিশিং",
      "তাঁতশিল্পীদের ন্যায্য পারিশ্রমিক ও দেশীয় কারুশিল্প সংরক্ষণ",
      "সরাসরি অনলাইন প্ল্যাটফর্ম ও দেশব্যাপী দ্রুত ডেলিভারি সুবিধা",
    ],
    metrics: [
      { label: "ফ্ল্যাগশিপ ব্র্যান্ড", value: "শিল্পালয় (Shilpalay)" },
      { label: "বিশেষত্ব", value: "হস্তনির্মিত পাঞ্জাবি" },
      { label: "প্ল্যাটফর্ম", value: "লাইভ ডিটুসি স্টোর" },
    ],
    brand: {
      name: "শিল্পালয় (Shilpalay)",
      tagline: "হস্তনির্মিত ঐতিহ্যবাহী পাঞ্জাবি ও অভিজাত মেনসওয়্যার।",
      story: [
        "শিল্পালয় বাংলার ঐতিহ্যবাহী পুরুষদের পোশাককে রুচিশীল আভিজাত্য ও সংস্কৃতির গর্বে রূপান্তর করে। প্রতিটি পাঞ্জাবি আরামদায়ক সুতি, সিল্ক ব্লেন্ড ও খাঁটি তাঁতের কাপড়ে নিপুণ সূচিকর্মের মাধ্যমে তৈরি করা হয়।",
        "উৎসব, সামাজিক আয়োজন কিংবা প্রাত্যহিক পরিপাটি উপস্থিতির জন্য শিল্পালয় তার নিজস্ব অনলাইন প্ল্যাটফর্মের মাধ্যমে নিখুঁত মাপ ও প্রিমিয়াম সেলাই মানের নিশ্চয়তা দেয়।",
      ],
      offerings: [
        "সিগনেচার ফেস্টিভ ও হেরিটেজ পাঞ্জাবি কালেকশন",
        "আরামদায়ক ফাইন কটন ও হ্যান্ডলুম মেনসওয়্যার",
        "লিমিটেড আর্টিসান এমব্রয়ডারি সংস্করণ",
        "অনলাইন স্টোরফ্রন্ট ও উপহার প্যাকেজিং",
      ],
    },
  },
  "global-trade": {
    companyName: "এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেড",
    statusBadge: "পরিচালনাধীন অঙ্গপ্রতিষ্ঠান",
    categoryBadge: "গ্লোবাল ট্রেড",
    companyTagline:
      "আন্তর্জাতিক সরবরাহ নেটওয়ার্কের সাথে আধুনিক ক্রস-বর্ডার বাণিজ্যের সেতুবন্ধন।",
    companyOverview: [
      "এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেড গ্রুপের আন্তর্জাতিক সোর্সিং, আমদানি-রপ্তানি সহায়তা এবং ক্রস-বর্ডার ডিজিটাল কমার্স কার্যক্রম পরিচালনা করে। গতি, স্বচ্ছতা ও প্রাতিষ্ঠানিক দক্ষতার ভিত্তিতে প্রতিষ্ঠানটি বিশ্বস্ত আন্তর্জাতিক নির্মাতাদের সাথে ক্রমবর্ধমান ভোক্তা ও বিটুবি বাজারের সংযোগ ঘটায়।",
      "তথ্যনির্ভর মার্চেন্ডাইজিং, সহজতর কাস্টমস সমন্বয় এবং নির্ভরযোগ্য ডেলিভারি ব্যবস্থার মাধ্যমে প্রতিষ্ঠানটি সাধারণ ক্রেতা ও ব্যবসায়িক অংশীদার উভয়ের জন্য বিশ্বমানের পণ্য সহজলভ্য করছে।",
    ],
    keyOperations: [
      "যাচাইকৃত আন্তর্জাতিক সাপ্লায়ার সোর্সিং ও বাণিজ্যিক সংগ্রহ",
      "ক্রস-বর্ডার ই-কমার্স অবকাঠামো ও ক্যাটালগ ব্যবস্থাপনা",
      "সহজতর কাস্টমস ক্লিয়ারেন্স ও মাল্টি-করিডোর লজিস্টিকস",
      "বিটুবি পাইকারি বাণিজ্য সহায়তা ও বাজার চাহিদা বিশ্লেষণ",
    ],
    metrics: [
      { label: "ফ্ল্যাগশিপ প্ল্যাটফর্ম", value: "Looklify" },
      { label: "পরিধি", value: "ক্রস-বর্ডার" },
      { label: "চ্যানেল", value: "লাইভ ট্রেড প্ল্যাটফর্ম" },
    ],
    brand: {
      name: "Looklify",
      tagline: "আধুনিক ক্রস-বর্ডার ই-কমার্স ও আন্তর্জাতিক ট্রেডিং প্ল্যাটফর্ম।",
      story: [
        "Looklify আধুনিক ক্রেতাদের জন্য আন্তর্জাতিক পণ্য সংগ্রহের অভিজ্ঞতাকে সহজ ও স্বচ্ছ করে তুলেছে। বাছাইকৃত গ্লোবাল ক্যাটালগ, স্বচ্ছ মূল্য নির্ধারণ এবং নির্ভরযোগ্য ডেলিভারির মাধ্যমে ক্রস-বর্ডার কেনাকাটার জটিলতা দূর করে এই প্ল্যাটফর্ম।",
        "এলিটবঙ্গ গ্লোবাল ট্রেড লিমিটেডের শক্তিশালী লজিস্টিকস ও সুশাসন কাঠামোর সহায়তায় Looklify ধারাবাহিকভাবে নতুন আন্তর্জাতিক বাণিজ্য করিডোর সম্প্রসারণ করছে।",
      ],
      offerings: [
        "বাছাইকৃত ক্রস-বর্ডার কনজিউমার ও লাইফস্টাইল ক্যাটালগ",
        "সরাসরি আন্তর্জাতিক সাপ্লায়ার সোর্সিং ও ফুলফিলমেন্ট",
        "স্বচ্ছ অর্ডার ট্র্যাকিং ও গ্রাহক সহায়তা",
        "বিটুবি বাণিজ্যিক প্রকিউরমেন্ট করিডোর",
      ],
    },
  },
  "it-solutions": {
    companyName: "এলিটবঙ্গ আইটি সলিউশনস লিমিটেড",
    statusBadge: "পরিচালনাধীন অঙ্গপ্রতিষ্ঠান",
    categoryBadge: "তথ্য প্রযুক্তি",
    companyTagline:
      "আধুনিক ডিজিটাল ইঞ্জিনিয়ারিং, প্রযুক্তি অবকাঠামো এবং নিরাপদ এন্টারপ্রাইজ সলিউশন।",
    companyOverview: [
      "এলিটবঙ্গ আইটি সলিউশনস লিমিটেড হলো গ্রুপের প্রযুক্তি ইঞ্জিনিয়ারিং ও ডিজিটাল রূপান্তরের অঙ্গপ্রতিষ্ঠান। এটি এলিটবঙ্গ পোর্টফোলিও এবং বহিরাগত বাণিজ্যিক অংশীদারদের জন্য নির্ভরযোগ্য, সম্প্রসারণযোগ্য ও নিরাপদ সফটওয়্যার ও প্রযুক্তি অবকাঠামো উন্নয়ন করে।",
      "ব্যবসায়িক সফটওয়্যার ইঞ্জিনিয়ারিং, ক্লাউড ও ডেটা সেবা, ডিজিটাল কমার্স এবং পরিচালিত প্রযুক্তি সহায়তার সমন্বয়ে প্রতিষ্ঠানটি শক্তিশালী শাসন এবং দীর্ঘমেয়াদি রক্ষণযোগ্যতার ভিত্তিতে কার্যকর সলিউশন সরবরাহ করে।",
    ],
    keyOperations: [
      "কাস্টম সফটওয়্যার ও ডিজিটাল প্ল্যাটফর্ম ইঞ্জিনিয়ারিং",
      "ক্লাউড, নেটওয়ার্ক ও প্রযুক্তি অবকাঠামো সেবা",
      "ডেটা, সাইবার সিকিউরিটি ও পরিচালিত প্রযুক্তি সহায়তা",
      "ডিজিটাল রূপান্তর পরামর্শ ও এন্টারপ্রাইজ ইন্টিগ্রেশন",
    ],
    metrics: [
      { label: "ফ্ল্যাগশিপ সেবা", value: "ডিজিটাল সলিউশন" },
      { label: "বিশেষত্ব", value: "নিরাপদ এন্টারপ্রাইজ প্রযুক্তি" },
      { label: "চ্যানেল", value: "বিটুবি ও ম্যানেজড সেবা" },
    ],
    brand: {
      name: "এলিটবঙ্গ আইটি সলিউশনস",
      tagline: "নিরাপদ ও সম্প্রসারণযোগ্য বৃদ্ধির জন্য প্রযুক্তি সলিউশন।",
      story: [
        "এলিটবঙ্গ আইটি সলিউশনস নিয়ন্ত্রিত সফটওয়্যার ইঞ্জিনিয়ারিং ও আধুনিক প্রযুক্তি পরিচালনা এক dependable সেবা প্ল্যাটফর্মে নিয়ে এসেছে। প্রতিটি প্রকল্প পরিমাপযোগ্য ব্যবসায়িক ফলাফল, নিরাপদ ডেলিভারি অনুশীলন এবং স্বচ্ছ পরিচালনার ওপর ভিত্তি করে পরিচালিত হয়।",
        "ডিজিটাল পণ্য ও এন্টারপ্রাইজ ইন্টিগ্রেশন থেকে অবকাঠামো ও ধারাবাহিক সহায়তা পর্যন্ত প্রতিষ্ঠানটি গুণগত মান, নির্ভরযোগ্যতা ও ডেটা সুরক্ষা বজায় রেখে সংস্থাগুলোকে আত্মবিশ্বাসের সঙ্গে ডিজিটালভাবে উন্নত করতে সহায়তা করে।",
      ],
      offerings: [
        "কাস্টম ওয়েব ও মোবাইল অ্যাপ্লিকেশন উন্নয়ন",
        "ক্লাউড, নেটওয়ার্ক ও অবকাঠামো সলিউশন",
        "সাইবার সিকিউরিটি ও ডেটা গভারনেন্স সেবা",
        "প্রযুক্তি পরামর্শ ও ম্যানেজড সাপোর্ট",
      ],
    },
  },
  "media-communications": {
    companyName: "মেরিডিয়ান মিডিয়া অ্যান্ড কমিউনিকেশন্স লিমিটেড",
    statusBadge: "পরিচালনাধীন অঙ্গপ্রতিষ্ঠান",
    categoryBadge: "মিডিয়া ও যোগাযোগ",
    companyTagline:
      "বাংলাদেশ ও বৈশ্বিক দর্শকদের যুক্ত করে স্বাধীন সাংবাদিকতা ও জনস্বার্থমূলক যোগাযোগ।",
    companyOverview: [
      "মেরিডিয়ান মিডিয়া অ্যান্ড কমিউনিকেশন্স লিমিটেড একটি স্বাধীন ডিজিটাল সাংবাদিকতা ও সম্প্রচারমাধ্যম প্রতিষ্ঠান, যা বাংলাদেশসহ বিশ্বের দর্শকদের জন্য নির্ভরযোগ্য দ্বিভাষিক প্রতিবেদন প্রকাশ করে।",
      "আধুনিক নিউজরুম মানদণ্ডে যাচাইকৃত জাতীয়, ব্যবসা, প্রযুক্তি ও আন্তর্জাতিক সংবাদ, সম্প্রচার প্রযোজনা, নাগরিক গল্প এবং জনস্বার্থমূলক যোগাযোগের মাধ্যমে স্থানীয় অভিজ্ঞতার সাথে বিশ্বকে যুক্ত করে।",
    ],
    keyOperations: [
      "স্বাধীন ডিজিটাল সাংবাদিকতা ও যাচাইকৃত দ্বিভাষিক প্রতিবেদন",
      "সম্প্রচারমাধ্যম প্রযোজনা ও আধুনিক নিউজরুম মানদণ্ড",
      "নাগরিক গল্প ও জনস্বার্থমূলক যোগাযোগ",
      "বাংলাদেশ ও বৈশ্বিক দর্শকদের জন্য সংবাদ পরিবেশন",
    ],
    metrics: [
      { label: "ফ্ল্যাগশিপ ব্র্যান্ড", value: "The Bengal Meridian" },
      { label: "সংবাদ পরিধি", value: "জাতীয় ও আন্তর্জাতিক" },
      { label: "মাধ্যম", value: "দ্বিভাষিক ডিজিটাল সংবাদ" },
    ],
    brand: {
      name: "দ্য বেঙ্গল মেরিডিয়ান",
      tagline: "যাচাইকৃত প্রতিবেদনে সমৃদ্ধ দ্বিভাষিক ডিজিটাল সংবাদ ও সাম্প্রতিক ঘটনা।",
      story: [
        "আধুনিক নিউজরুম মানদণ্ডে যাচাইকৃত জাতীয়, ব্যবসা, প্রযুক্তি ও আন্তর্জাতিক সংবাদ পরিবেশনকারী দ্বিভাষিক (EN | বাং) ডিজিটাল সংবাদ ও সাম্প্রতিক ঘটনা পোর্টাল।",
      ],
      offerings: [
        "যাচাইকৃত জাতীয় সংবাদ ও সাম্প্রতিক ঘটনা",
        "ব্যবসা, প্রযুক্তি ও আন্তর্জাতিক সংবাদ",
        "দ্বিভাষিক ডিজিটাল সাংবাদিকতা (EN | বাং)",
        "সম্প্রচারমাধ্যম ও নাগরিক গল্প",
      ],
    },
  },
  "restaurant-franchise": {
    companyName: "এলিটবঙ্গ রেস্টুরেন্ট ফ্র্যাঞ্চাইজি",
    statusBadge: "পরিচালনাধীন অঙ্গপ্রতিষ্ঠান",
    categoryBadge: "আতিথেয়তা ও কিউএসআর ফ্র্যাঞ্চাইজি",
    companyTagline:
      "বাংলাদেশজুড়ে সম্প্রসারণযোগ্য কুইক-সার্ভিস রেস্টুরেন্ট ধারণা ও স্বাস্থ্যসম্মত ফ্র্যাঞ্চাইজি কার্যক্রম।",
    companyOverview: [
      "এলিটবঙ্গ রেস্টুরেন্ট ফ্র্যাঞ্চাইজি বাংলাদেশের গুরুত্বপূর্ণ শহরাঞ্চলে সম্প্রসারণযোগ্য কুইক-সার্ভিস রেস্টুরেন্ট (QSR) ধারণা ও মানসম্মত খাবারের কিয়স্ক গড়ে তোলে।",
      "স্বাস্থ্যসম্মত পরিচালনা, সামঞ্জস্যপূর্ণ রন্ধনমান এবং ফ্র্যাঞ্চাইজি মডেলের মাধ্যমে প্রতিষ্ঠানটি রাস্তার খাবারকে আধুনিক করে শহরের ব্যস্ত এলাকায় সেবা দেয়।",
    ],
    keyOperations: [
      "সম্প্রসারণযোগ্য কুইক-সার্ভিস রেস্টুরেন্ট ধারণা",
      "মানসম্মত খাবারের কিয়স্ক ও ফ্র্যাঞ্চাইজি পরিচালনা",
      "স্বাস্থ্যসম্মত রাস্তার খাবার ও গুণগত মান",
      "বাংলাদেশের ব্যস্ত শহরাঞ্চলে সম্প্রসারণ",
    ],
    metrics: [
      { label: "ফ্ল্যাগশিপ ব্র্যান্ড", value: "মামার কেটলি" },
      { label: "বিশেষত্ব", value: "চা ও কারুশিল্পসমৃদ্ধ নাশতা" },
      { label: "মডেল", value: "কিউএসআর ফ্র্যাঞ্চাইজি" },
    ],
    brand: {
      name: "মামার কেটলি",
      tagline: "শহরের জন্য বাংলার ঐতিহ্যবাহী চা ও স্বাস্থ্যসম্মত দ্রুত পরিবেশিত নাশতা।",
      story: [
        "ঐতিহ্যবাহী চা ও কারুশিল্পসমৃদ্ধ নাশতার এই স্বতন্ত্র কার্ট ফ্র্যাঞ্চাইজি নতুন করে ফিরিয়ে আনে বাংলার নস্টালজিক চায়ের সংস্কৃতি, সদ্য তৈরি চায়ের মিশ্রণ এবং স্বাস্থ্যসম্মত দ্রুত পরিবেশিত নাশতা—শহরের ব্যস্ততম স্থানগুলোতে।",
      ],
      offerings: [
        "সদ্য তৈরি স্বতন্ত্র চায়ের মিশ্রণ",
        "বাংলার কারুশিল্পসমৃদ্ধ নাশতা",
        "স্বাস্থ্যসম্মত দ্রুত পরিবেশন",
        "শহুরে কার্ট ও ফ্র্যাঞ্চাইজি সুযোগ",
      ],
    },
  },
};

interface SubsidiaryDetailContentProps {
  subsidiary: SubsidiaryDetail;
  otherSubsidiaries: SubsidiaryDetail[];
}

export function SubsidiaryDetailContent({
  subsidiary,
  otherSubsidiaries,
}: SubsidiaryDetailContentProps) {
  const { lang } = useLanguage();
  const isBn = lang === "bn";
  const bn = SUBSIDIARY_BN[subsidiary.slug];

  const companyName = isBn && bn ? bn.companyName : subsidiary.companyName;
  const statusBadge = isBn && bn ? bn.statusBadge : subsidiary.statusBadge;
  const categoryBadge =
    isBn && bn ? bn.categoryBadge : subsidiary.categoryBadge;
  const companyTagline =
    isBn && bn ? bn.companyTagline : subsidiary.companyTagline;
  const companyOverview =
    isBn && bn ? bn.companyOverview : subsidiary.companyOverview;
  const keyOperations =
    isBn && bn ? bn.keyOperations : subsidiary.keyOperations;
  const metrics = isBn && bn ? bn.metrics : subsidiary.metrics;

  const brandName = isBn && bn ? bn.brand.name : subsidiary.brand.name;
  const brandTagline = isBn && bn ? bn.brand.tagline : subsidiary.brand.tagline;
  const brandStory = isBn && bn ? bn.brand.story : subsidiary.brand.story;
  const brandOfferings =
    isBn && bn ? bn.brand.offerings : subsidiary.brand.offerings;
  const isJomidarBrand =
    subsidiary.brand.logoSrc === "/brands/brand_jomidar.jpeg";
  const isFullBleedBrand =
    isJomidarBrand || subsidiary.brand.logoSrc === "/brands/brand_tbm.jpg";

  return (
    <>
      {/* Top Executive Header Strip */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#0B2240] py-14 text-white sm:py-16">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#C59B27]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300"
          >
            <Link href="/" className="transition-colors hover:text-[#E5C158]">
              {isBn ? "হোম" : "Home"}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href="/businesses"
              className="transition-colors hover:text-[#E5C158]"
            >
              {isBn ? "আমাদের প্রতিষ্ঠান" : "Our Businesses"}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#E5C158]">{companyName}</span>
          </nav>

          <Link
            href="/businesses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-[#E5C158]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {isBn ? "সকল প্রতিষ্ঠানে ফিরে যান" : "Back to All Businesses"}
            </span>
          </Link>
        </div>
      </section>

      {/* Section 1: Company Overview */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Company Logo Card */}
            <div className="lg:col-span-4">
              <div className="flex aspect-[16/10] min-h-[176px] w-full items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-sm sm:min-h-[220px] sm:px-6 sm:py-6">
                <Image
                  src={subsidiary.companyLogoSrc}
                  alt={subsidiary.companyName}
                  width={340}
                  height={200}
                  priority
                  unoptimized
                  className={`h-auto w-auto max-h-36 max-w-full object-contain sm:max-h-44 ${
                    subsidiary.logoScaleClass ?? ""
                  }`}
                />
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#F4F7FA] p-5">
                {metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between border-b border-slate-200/80 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      {metric.label}
                    </span>
                    <span className="font-heading text-xs font-bold text-[#0B2240]">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Company Narrative */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="corporate-badge-gold">{statusBadge}</span>
                <span className="corporate-badge">{categoryBadge}</span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                {companyName}
              </h1>

              <p className="mt-3 font-heading text-base font-semibold text-[#9A7611] sm:text-lg">
                {companyTagline}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#334155] sm:text-base text-justify">
                {companyOverview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6">
                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0B2240] uppercase">
                  {isBn
                    ? "পরিচালনাগত কার্যক্রম ও সক্ষমতা"
                    : "Operational Focus & Capabilities"}
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {keyOperations.map((op) => (
                    <li
                      key={op}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]"
                    >
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#C59B27]"
                        aria-hidden="true"
                      />
                      <span>{op}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Separate Consumer Brand Showcase (where applicable) */}
      {subsidiary.slug !== "it-solutions" && (
      <section className="border-b border-slate-200 bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="corporate-badge-gold">
              {isBn ? "ফ্ল্যাগশিপ ব্র্যান্ড" : "Flagship Brand"}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
              {brandName}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
            {/* Left Column: Flagship Brand Logo Box */}
            <div className="lg:col-span-5">
              <div
                className={`flex aspect-[16/10] min-h-[180px] w-full overflow-hidden rounded-2xl sm:min-h-[220px] ${
                  isFullBleedBrand
                    ? isJomidarBrand
                      ? "border border-slate-200 shadow-sm"
                      : ""
                    : `items-center justify-center border px-4 py-5 shadow-sm sm:px-6 sm:py-6 ${
                        subsidiary.brand.surface === "royal-black"
                          ? "border-neutral-800 bg-[#0A0A0A]"
                          : subsidiary.brand.surface === "ocean-blue"
                          ? "border-[#0077B6] bg-[#0077B6]"
                          : subsidiary.brand.surface === "deep-navy"
                          ? "border-[#0B1F3A] bg-[#0B1F3A]"
                          : "border-slate-200 bg-white"
                      }`
                }`}
              >
                <Image
                  src={subsidiary.brand.logoSrc}
                  alt={`${subsidiary.brand.name} Official Logo`}
                  width={360}
                  height={220}
                  unoptimized
                  className={
                    isFullBleedBrand
                      ? "h-full w-full object-cover object-center"
                      : `h-auto w-auto max-h-36 max-w-full object-contain sm:max-h-44 ${
                          subsidiary.brand.logoScaleClass ?? ""
                        }`
                  }
                />
              </div>
            </div>

            {/* Right Column: Brand Story, Offerings & Conditional CTA */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-wider text-[#9A7611] uppercase">
                {isBn
                  ? `${companyName}-এর ফ্ল্যাগশিপ ব্র্যান্ড`
                  : `Flagship Brand of ${subsidiary.companyName}`}
              </p>
              <h3 className="mt-1.5 font-heading text-2xl font-extrabold text-[#0B2240] sm:text-3xl">
                {brandName}
              </h3>
              <p className="mt-2 font-heading text-sm font-semibold text-slate-600 sm:text-base">
                {brandTagline}
              </p>

              <div className="mt-5 space-y-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                {brandStory.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  {isBn ? "প্রধান পণ্য ও সেবাসমূহ" : "Core Offerings"}
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {brandOfferings.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-[#0B2240]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B27]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conditional Website CTA */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                {subsidiary.brand.websiteUrl && (
                  <a
                    href={subsidiary.brand.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0B2240] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#102A43] sm:w-auto"
                  >
                    <span>
                      {isBn ? "ওয়েবসাইট ভিজিট করুন" : "Visit Website"}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#E5C158]" />
                  </a>
                )}

                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611] sm:w-auto"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isBn
                      ? subsidiary.brand.inquiryLabelBn ??
                        "বিটুবি ও ডিস্ট্রিবিউশন যোগাযোগ"
                      : subsidiary.brand.inquiryLabel ??
                        "B2B & Distribution Inquiry"}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Section 3: Explore Other Concerns */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="corporate-badge">
                {isBn ? "এলিটবঙ্গ পোর্টফোলিও" : "Elitebanga Portfolio"}
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B2240]">
                {isBn
                  ? "অন্যান্য অঙ্গপ্রতিষ্ঠান দেখুন"
                  : "Explore Other Group Subsidiaries"}
              </h2>
            </div>
            <Link
              href="/businesses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2240] transition-colors hover:text-[#C59B27]"
            >
              <span>{isBn ? "সকল প্রতিষ্ঠান" : "All Concerns"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherSubsidiaries.map((other) => {
              const otherBn = SUBSIDIARY_BN[other.slug];
              return (
                <Link
                  key={other.slug}
                  href={`/businesses/${other.slug}`}
                  className="group flex items-center justify-between gap-5 rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6 transition-all hover:border-[#C59B27] hover:bg-white hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-2">
                      <Image
                        src={other.companyLogoSrc}
                        alt={other.companyName}
                        fill
                        unoptimized
                        className="object-contain p-1.5"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold tracking-wider text-[#9A7611] uppercase">
                        {isBn && otherBn
                          ? otherBn.categoryBadge
                          : other.categoryBadge}
                      </p>
                      <h3 className="mt-0.5 font-heading text-base font-bold text-[#0B2240] group-hover:text-[#C59B27]">
                        {isBn && otherBn
                          ? otherBn.companyName
                          : other.companyName}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {isBn ? "ফ্ল্যাগশিপ ব্র্যান্ড: " : "Flagship Brand: "}
                        {isBn && otherBn ? otherBn.brand.name : other.brand.name}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#C59B27]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
