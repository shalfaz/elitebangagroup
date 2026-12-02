import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  breadcrumb: string;
  backgroundImage?: string;
}

export function PageHeader({
  badge,
  title,
  description,
  breadcrumb,
  backgroundImage = "/images/hero-heritage.jpg",
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b-2 border-[#C59B27]/40 bg-[#0B2240] py-16 text-white sm:py-22">
      {/* Contextual Corporate Background Photograph */}
      <Image
        src={backgroundImage}
        alt={`${breadcrumb} — Elitebanga Group`}
        fill
        priority
        unoptimized
        className="object-cover object-center"
      />

      {/* Sleek Dark Navy Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0B2240]/92 via-[#0B2240]/75 to-[#0B2240]/50"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0B2240]/50 via-transparent to-[#0B2240]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-200"
        >
          <Link href="/" className="transition-colors hover:text-[#E5C158]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#E5C158]">{breadcrumb}</span>
        </nav>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/55 bg-[#0B2240]/60 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#E5C158] uppercase backdrop-blur-xs">
          {badge}
        </span>

        <h1 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-100 sm:text-lg text-justify">
          {description}
        </p>
      </div>
    </section>
  );
}
