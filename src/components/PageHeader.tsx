import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageHeader({
  badge,
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[#0B2240] py-16 text-white sm:py-20">
      <div
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#C59B27]/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-300"
        >
          <Link href="/" className="transition-colors hover:text-[#E5C158]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#E5C158]">{breadcrumb}</span>
        </nav>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C59B27]/50 bg-[#C59B27]/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#E5C158] uppercase">
          {badge}
        </span>

        <h1 className="mt-4 max-w-4xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg text-justify">
          {description}
        </p>
      </div>
    </section>
  );
}
