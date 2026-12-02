import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactSection } from "@/components/ContactSection";
import { SubsidiaryLogo } from "@/components/BrandLogo";
import { BUSINESS_CONCERNS } from "@/data/corporate";

export const metadata: Metadata = {
  title: "Contact & B2B Inquiries",
  description:
    "Contact Elitebanga Group headquarters, submit a B2B distribution or partnership inquiry, or reach any of our five concerns directly.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Contact & Partnerships"
        breadcrumb="Contact"
        title="B2B Partnerships, Distribution & Corporate Inquiries"
        description="Reach our central headquarters or connect directly with the dedicated commercial desk of any Elitebanga Group subsidiary."
      />

      {/* Interactive B2B Inquiry Form & HQ Info */}
      <ContactSection />

      {/* Subsidiary Contact Directory */}
      <section className="bg-[#F8FAFC] py-20 sm:py-24 dark:bg-[#0B101D]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="corporate-badge-gold">Subsidiary Directory</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1120] sm:text-4xl dark:text-white">
              Direct Concern Desks
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BUSINESS_CONCERNS.map((concern) => (
              <div
                key={concern.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-amber-500/20 dark:bg-[#111827]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <SubsidiaryLogo
                      src={concern.logoSrc}
                      alt={concern.companyName}
                      monogram={concern.monogram}
                      size="sm"
                    />
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B1120] dark:text-white">
                        {concern.companyName}
                      </h3>
                      <p className="text-xs font-semibold text-[#926F12] dark:text-[#D4AF37]">
                        {concern.flagshipBrand}
                        {concern.bengaliName ? ` (${concern.bengaliName})` : ""}
                      </p>
                    </div>
                  </div>
                  <span className="corporate-badge shrink-0">
                    {concern.categoryBadge}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <a
                    href={`mailto:${concern.contactEmail}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#926F12] dark:text-slate-300 dark:hover:text-[#D4AF37]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{concern.contactEmail}</span>
                  </a>

                  {concern.isExternal && concern.href && (
                    <a
                      href={concern.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#926F12] hover:underline dark:text-[#D4AF37]"
                    >
                      <span>Live Platform</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* One World Hands CSR Directory Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-amber-500/20 dark:bg-[#111827]">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <SubsidiaryLogo
                    src="/logos/one-world-hands.png"
                    alt="One World Hands"
                    monogram="OW"
                    size="sm"
                  />
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#0B1120] dark:text-white">
                      One World Hands
                    </h3>
                    <p className="text-xs font-semibold text-[#926F12] dark:text-[#D4AF37]">
                      CSR &amp; Community Development
                    </p>
                  </div>
                </div>
                <span className="corporate-badge shrink-0">Social Impact</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <a
                  href="mailto:csr@elitebangagroup.com"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#926F12] dark:text-slate-300 dark:hover:text-[#D4AF37]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>csr@elitebangagroup.com</span>
                </a>
                <a
                  href="https://one-world-hands.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#926F12] hover:underline dark:text-[#D4AF37]"
                >
                  <span>Visit Portal</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
