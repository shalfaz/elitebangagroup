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

      {/* Interactive B2B Inquiry Form & HQ Info (#FFFFFF) */}
      <ContactSection />

      {/* Subsidiary Contact Directory (#F4F7FA) */}
      <section className="bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="corporate-badge-gold">Subsidiary Directory</span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
              Direct Concern Desks
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {BUSINESS_CONCERNS.map((concern) => (
              <div
                key={concern.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <SubsidiaryLogo
                      src={concern.logoSrc}
                      alt={concern.companyName}
                      monogram={concern.monogram}
                      size="sm"
                    />
                    <div>
                      <h3 className="font-heading text-base font-bold text-[#0B2240]">
                        {concern.companyName}
                      </h3>
                      <p className="text-xs font-semibold text-[#9A7611]">
                        {concern.flagshipBrand}
                      </p>
                    </div>
                  </div>
                  <span className="corporate-badge shrink-0">
                    {concern.categoryBadge}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <a
                    href={`mailto:${concern.contactEmail}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#334155] transition-colors hover:text-[#C59B27]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{concern.contactEmail}</span>
                  </a>

                  {concern.isExternal && concern.href && (
                    <a
                      href={concern.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A7611] hover:underline"
                    >
                      <span>Live Platform</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* One World Hands CSR Directory Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-[#C59B27] hover:shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#0284C7] bg-gradient-to-br from-[#0077B6] to-[#0284C7] p-1.5 shadow-xs">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logos/ebg_community_owh_logo.png"
                      alt="One World Hands"
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#0B2240]">
                      One World Hands
                    </h3>
                    <p className="text-xs font-semibold text-[#9A7611]">
                      CSR &amp; Community Development
                    </p>
                  </div>
                </div>
                <span className="corporate-badge shrink-0">Social Impact</span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <a
                  href="mailto:csr@elitebangagroup.com"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#334155] transition-colors hover:text-[#C59B27]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>csr@elitebangagroup.com</span>
                </a>
                <a
                  href="https://one-world-hands.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A7611] hover:underline"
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
