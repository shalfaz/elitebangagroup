import Image from "next/image";
import Link from "next/link";
import { BRAND_MARQUEE_ITEMS, type BrandSurface } from "@/data/corporate";

function getTileClasses(surface: BrandSurface) {
  if (surface === "leaf-green") {
    return {
      card: "border-[#16A34A] bg-gradient-to-br from-[#15803D] to-[#22C55E] hover:border-[#14532D] shadow-sm",
      label: "text-white",
    };
  }
  if (surface === "ocean-blue") {
    return {
      card: "border-[#0284C7] bg-gradient-to-br from-[#0077B6] to-[#0284C7] hover:border-[#0369A1] shadow-sm",
      label: "text-white",
    };
  }
  return {
    card: "border-slate-200 bg-white hover:border-[#C59B27] shadow-xs",
    label: "text-slate-600",
  };
}

export function BrandLogoMarquee() {
  // Duplicate items so the 50% CSS translateX loop is completely seamless
  const trackItems = [
    ...BRAND_MARQUEE_ITEMS,
    ...BRAND_MARQUEE_ITEMS,
    ...BRAND_MARQUEE_ITEMS,
    ...BRAND_MARQUEE_ITEMS,
  ];

  return (
    <section
      aria-label="Our Brands and Initiatives"
      className="border-t border-slate-200/80 bg-[#F4F7FA] pb-16 pt-16 sm:pb-20 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="corporate-badge-gold">Portfolio &amp; Impact</span>
          <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#0B2240] sm:text-3xl">
            Our Brands &amp; Initiatives
          </h2>
        </div>
      </div>

      {/* Seamless Infinite Auto-Scrolling Marquee */}
      <div className="marquee-wrapper relative mt-10 overflow-hidden">
        {/* Soft edge fade masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#F4F7FA] to-transparent sm:w-28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#F4F7FA] to-transparent sm:w-28"
          aria-hidden="true"
        />

        <div className="animate-marquee flex items-center gap-6 px-3">
          {trackItems.map((item, idx) => {
            const styles = getTileClasses(item.surface);
            return (
              <Link
                key={`${item.id}-${idx}`}
                href={item.href}
                aria-label={`${item.name} — ${item.subtitle}`}
                className={`group flex h-36 w-60 shrink-0 flex-col items-center justify-between rounded-xl border px-6 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:w-64 ${styles.card}`}
              >
                <div className="flex h-20 w-full items-center justify-center overflow-hidden">
                  <Image
                    src={item.logoSrc}
                    alt={item.name}
                    width={200}
                    height={80}
                    unoptimized
                    className={`h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
                      item.logoScaleClass ?? ""
                    }`}
                  />
                </div>
                <span
                  className={`mt-2 text-[10px] font-bold tracking-widest uppercase ${styles.label}`}
                >
                  {item.subtitle}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
