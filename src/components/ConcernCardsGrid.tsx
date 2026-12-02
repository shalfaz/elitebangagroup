import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SUBSIDIARIES } from "@/data/corporate";

export function ConcernCardsGrid() {
  return (
    <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
      {SUBSIDIARIES.map((sub) => (
        <Link
          key={sub.slug}
          href={`/businesses/${sub.slug}`}
          aria-label={`Explore ${sub.companyName} — Flagship Brand: ${sub.brand.name}`}
          className="group relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-[#C59B27] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27] focus-visible:ring-offset-2"
        >
          {/* Default State: Centered Subsidiary Logo Only */}
          <div className="flex h-full w-full items-center justify-center overflow-hidden transition-transform duration-500 ease-out group-hover:scale-105">
            <Image
              src={sub.companyLogoSrc}
              alt={sub.companyName}
              width={280}
              height={160}
              unoptimized
              className={`w-auto object-contain ${
                sub.logoScaleClass ?? "h-24 md:h-28"
              }`}
            />
          </div>

          {/* Hover State: Directional Glass Blur Navy Overlay */}
          <div className="absolute inset-0 flex translate-y-full flex-col justify-between bg-[#0B2240]/88 p-6 text-white opacity-0 backdrop-blur-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <div>
              <span className="inline-block rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#E5C158] uppercase">
                {sub.categoryBadge}
              </span>
              <h3 className="mt-3 font-heading text-lg font-extrabold leading-snug text-white">
                {sub.companyName}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-slate-200">
                Flagship Brand:{" "}
                <span className="font-bold text-[#E5C158]">
                  {sub.brand.name}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-1.5 border-t border-white/15 pt-3 text-xs font-bold tracking-wide text-[#D4AF37] uppercase">
              <span>View More</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
