"use client";

import Link from "next/link";
import { FileDown, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getTranslations } from "@/data/translations";
import { GroupLogo } from "./BrandLogo";

export function Footer() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const isBn = lang === "bn";

  return (
    <footer className="border-t-2 border-[#C59B27] bg-[#0B2240] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Overview & Corporate Profile (lg:col-span-4) */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <GroupLogo size="footer" />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300 text-justify">
              {t.footer.summary}
            </p>

            <div className="mt-6">
              <Link
                href="/corporate-profile"
                className="inline-flex items-center gap-2 rounded-lg border border-[#C59B27]/50 bg-[#C59B27]/12 px-4 py-2.5 text-xs font-bold tracking-wide text-[#E5C158] transition-colors hover:bg-[#C59B27] hover:text-[#0B2240]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>{t.footer.profileBtn}</span>
              </Link>
            </div>
          </div>

          {/* Column 2: CORPORATE (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xs font-bold tracking-wider text-[#E5C158] uppercase">
              {t.footer.corporateTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href="/about#vision"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.aboutSub.vision}
                </Link>
              </li>
              <li>
                <Link
                  href="/about#leadership"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.aboutSub.leadership}
                </Link>
              </li>
              <li>
                <Link
                  href="/about#milestones"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.aboutSub.milestones}
                </Link>
              </li>
              <li>
                <Link
                  href="/media"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.media}
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.careers}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: OUR CONCERNS stacked above IMPACT & INQUIRIES (lg:col-span-3) */}
          <div className="lg:col-span-3">
            <div>
              <h3 className="font-heading text-xs font-bold tracking-wider text-[#E5C158] uppercase">
                {t.footer.concernsTitle}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/businesses/food-and-beverage"
                    className="transition-colors hover:text-white"
                  >
                    Elitebanga Food &amp; Beverage Ltd.
                  </Link>
                </li>
                <li>
                  <Link
                    href="/businesses/fashions"
                    className="transition-colors hover:text-white"
                  >
                    Elitebanga Fashions Limited
                  </Link>
                </li>
                <li>
                  <Link
                    href="/businesses/global-trade"
                    className="transition-colors hover:text-white"
                  >
                    Elitebanga Global Trade Limited
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mt-7">
              <h3 className="font-heading text-xs font-bold tracking-wider text-[#E5C158] uppercase">
                {t.footer.impactTitle}
              </h3>
              <ul className="mt-3.5 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/contribute#community"
                    className="transition-colors hover:text-white"
                  >
                    {t.nav.contributeSub.community}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contribute#sustainability"
                    className="transition-colors hover:text-white"
                  >
                    {t.nav.contributeSub.sustainability}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contribute#safety"
                    className="transition-colors hover:text-white"
                  >
                    {t.nav.contributeSub.safety}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 4: CONTACT & INQUIRIES (lg:col-span-3) */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-xs font-bold tracking-wider text-[#E5C158] uppercase">
              {isBn ? "যোগাযোগ ও অনুসন্ধান" : "Contact & Inquiries"}
            </h3>

            <div className="mt-4 space-y-3.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C158]"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  Elitebanga Group Corporate House, Dhaka, Bangladesh
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E5C158]"
                  aria-hidden="true"
                />
                <a
                  href="mailto:partnerships@elitebangagroup.com"
                  className="transition-colors hover:text-white"
                >
                  partnerships@elitebangagroup.com
                </a>
              </div>

              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center font-semibold text-[#E5C158] transition-colors hover:text-white"
                >
                  {t.footer.inquiriesLink}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-slate-300 sm:flex-row">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>{t.footer.location}</span>
            <span className="h-1 w-1 rounded-full bg-[#C59B27]" />
            <span>{t.brand.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
