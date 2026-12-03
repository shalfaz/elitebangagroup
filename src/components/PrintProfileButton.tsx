"use client";

import { Printer } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function PrintProfileButton() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-lg bg-[#C59B27] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#A67F1E]"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>
        {isBn
          ? "কর্পোরেট প্রোফাইল PDF ডাউনলোড / প্রিন্ট"
          : "Download / Print Corporate Profile PDF"}
      </span>
    </button>
  );
}
