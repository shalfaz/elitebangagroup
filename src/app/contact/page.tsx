import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Elitebanga Group Corporate House in Dhaka, Bangladesh for general inquiries, partnerships, and distribution.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Contact Us"
        breadcrumb="Contact"
        title="Connect With Elitebanga Group"
        description="Reach our Corporate Headquarters in Dhaka for general inquiries, business partnerships, distribution opportunities, and institutional communications."
        backgroundImage="/images/hero-heritage.jpg"
      />

      {/* 2-Column Executive Contact Layout */}
      <ContactSection />

      {/* Full-Width Interactive Dhaka Map */}
      <section className="border-t border-slate-200 bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="corporate-badge-gold">Location Map</span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
                Find Us in Dhaka, Bangladesh
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              Elitebanga Group Corporate House · Dhaka, Bangladesh
            </p>
          </div>

          <div className="h-[380px] w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm md:h-[420px]">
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
