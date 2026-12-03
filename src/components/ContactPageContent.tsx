"use client";

import { useLanguage } from "@/context/LanguageContext";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";

export function ContactPageContent() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <>
      <PageHeader
        badge="Contact Us"
        badgeBn="যোগাযোগ করুন"
        breadcrumb="Contact"
        breadcrumbBn="যোগাযোগ"
        title="Connect With Elitebanga Group"
        titleBn="এলিটবঙ্গ গ্রুপের সাথে যুক্ত হোন"
        description="Reach our Corporate Headquarters in Dhaka for general inquiries, business partnerships, distribution opportunities, and institutional communications."
        descriptionBn="সাধারণ অনুসন্ধান, ব্যবসায়িক অংশীদারিত্ব, ডিস্ট্রিবিউশন সুযোগ এবং প্রাতিষ্ঠানিক যোগাযোগের জন্য আমাদের ঢাকা প্রধান কার্যালয়ে যোগাযোগ করুন।"
        backgroundImage="/images/hero-heritage.jpg"
      />

      <ContactSection />

      {/* Full-Width Interactive Dhaka Map */}
      <section className="border-t border-slate-200 bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="corporate-badge-gold">
                {isBn ? "অবস্থান মানচিত্র" : "Location Map"}
              </span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                {isBn
                  ? "ঢাকায় আমাদের অবস্থান"
                  : "Find Us in Dhaka, Bangladesh"}
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              {isBn
                ? "এলিটবঙ্গ গ্রুপ কর্পোরেট হাউস · ঢাকা, বাংলাদেশ"
                : "Elitebanga Group Corporate House · Dhaka, Bangladesh"}
            </p>
          </div>

          <div className="h-[280px] w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm sm:h-[380px] md:h-[420px]">
            <iframe
              title="Elitebanga Group — Dhaka, Bangladesh Location Map"
              src="https://maps.google.com/maps?q=Dhaka,+Bangladesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
