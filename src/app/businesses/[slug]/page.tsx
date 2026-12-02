import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Mail,
} from "lucide-react";
import { SUBSIDIARIES, getSubsidiaryBySlug } from "@/data/corporate";

interface SubsidiaryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SUBSIDIARIES.map((sub) => ({ slug: sub.slug }));
}

export async function generateMetadata({
  params,
}: SubsidiaryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const subsidiary = getSubsidiaryBySlug(slug);
  if (!subsidiary) {
    return { title: "Subsidiary Not Found" };
  }
  return {
    title: `${subsidiary.companyName} (${subsidiary.brand.name})`,
    description: subsidiary.companyTagline,
  };
}

export default async function SubsidiaryDetailPage({
  params,
}: SubsidiaryPageProps) {
  const { slug } = await params;
  const subsidiary = getSubsidiaryBySlug(slug);

  if (!subsidiary) {
    notFound();
  }

  const otherSubsidiaries = SUBSIDIARIES.filter((s) => s.slug !== slug);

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
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href="/businesses"
              className="transition-colors hover:text-[#E5C158]"
            >
              Our Businesses
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#E5C158]">
              {subsidiary.companyName}
            </span>
          </nav>

          <Link
            href="/businesses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-[#E5C158]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Businesses</span>
          </Link>
        </div>
      </section>

      {/* Section 1: Company Overview */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Company Logo Card */}
            <div className="lg:col-span-4">
              <div className="flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                <Image
                  src={subsidiary.companyLogoSrc}
                  alt={subsidiary.companyName}
                  width={280}
                  height={160}
                  priority
                  unoptimized
                  className={`w-auto object-contain ${
                    subsidiary.logoScaleClass ?? "h-32"
                  }`}
                />
              </div>

              {/* Subsidiary Metrics Strip */}
              <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#F4F7FA] p-5">
                {subsidiary.metrics.map((metric) => (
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
                <span className="corporate-badge-gold">
                  {subsidiary.statusBadge}
                </span>
                <span className="corporate-badge">
                  {subsidiary.categoryBadge}
                </span>
              </div>

              <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
                {subsidiary.companyName}
              </h1>

              <p className="mt-3 font-heading text-base font-semibold text-[#9A7611] sm:text-lg">
                {subsidiary.companyTagline}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-7 text-[#334155] sm:text-base text-justify">
                {subsidiary.companyOverview.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Key Operations */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F4F7FA] p-6">
                <h2 className="font-heading text-sm font-bold tracking-wider text-[#0B2240] uppercase">
                  Operational Focus &amp; Capabilities
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {subsidiary.keyOperations.map((op) => (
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

      {/* Section 2: Flagship Brand Showcase — 2-Column Split Layout */}
      <section className="border-b border-slate-200 bg-[#F4F7FA] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="corporate-badge-gold">Flagship Brand</span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B2240] sm:text-4xl">
              {subsidiary.brand.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Flagship Brand Logo Box */}
            <div className="lg:col-span-5">
              <div
                className={`flex h-72 flex-col items-center justify-center overflow-hidden rounded-2xl border p-8 shadow-sm ${
                  subsidiary.brand.surface === "leaf-green"
                    ? "border-[#16A34A] bg-gradient-to-br from-[#15803D] to-[#22C55E]"
                    : subsidiary.brand.surface === "ocean-blue"
                    ? "border-[#0284C7] bg-gradient-to-br from-[#0077B6] to-[#0284C7]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex h-48 w-full items-center justify-center overflow-hidden">
                  <Image
                    src={subsidiary.brand.logoSrc}
                    alt={`${subsidiary.brand.name} Official Logo`}
                    width={280}
                    height={180}
                    unoptimized
                    className={`h-36 w-auto object-contain ${
                      subsidiary.brand.logoScaleClass ?? ""
                    }`}
                  />
                </div>
                {subsidiary.brand.surface === "leaf-green" && (
                  <span className="mt-4 text-xs font-bold tracking-[0.22em] text-white/95 uppercase">
                    Food &amp; Beverage
                  </span>
                )}
              </div>
            </div>

            {/* Right Column: Brand Story, Offerings & Conditional CTA */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-wider text-[#9A7611] uppercase">
                Flagship Brand of {subsidiary.companyName}
              </p>
              <h3 className="mt-1.5 font-heading text-2xl font-extrabold text-[#0B2240] sm:text-3xl">
                {subsidiary.brand.name}
              </h3>
              <p className="mt-2 font-heading text-sm font-semibold text-slate-600 sm:text-base">
                {subsidiary.brand.tagline}
              </p>

              <div className="mt-5 space-y-4 text-sm leading-7 text-[#334155] sm:text-[15px] text-justify">
                {subsidiary.brand.story.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Product Offerings */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-[11px] font-bold tracking-wider text-slate-500 uppercase">
                  Core Offerings
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {subsidiary.brand.offerings.map((item) => (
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

              {/* Action Buttons — External Website CTA ONLY for live brands (Shilpalay & Looklify) */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {subsidiary.brand.websiteUrl && (
                  <a
                    href={subsidiary.brand.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B2240] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#102A43]"
                  >
                    <span>Visit Website</span>
                    <ArrowUpRight className="h-4 w-4 text-[#E5C158]" />
                  </a>
                )}

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B2240] transition-colors hover:border-[#C59B27] hover:text-[#9A7611]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>B2B &amp; Distribution Inquiry</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Explore Other Concerns */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="corporate-badge">Elitebanga Portfolio</span>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-[#0B2240]">
                Explore Other Group Subsidiaries
              </h2>
            </div>
            <Link
              href="/businesses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2240] transition-colors hover:text-[#C59B27]"
            >
              <span>All Concerns</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {otherSubsidiaries.map((other) => (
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
                      {other.categoryBadge}
                    </p>
                    <h3 className="mt-0.5 font-heading text-base font-bold text-[#0B2240] group-hover:text-[#C59B27]">
                      {other.companyName}
                    </h3>
                    <p className="text-xs text-slate-600">
                      Flagship Brand: {other.brand.name}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#C59B27]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
