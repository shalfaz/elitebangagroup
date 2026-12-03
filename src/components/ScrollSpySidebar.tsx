"use client";

import { useEffect, useState } from "react";

export interface ScrollSpyItem {
  id: string;
  number: string;
  label: string;
}

interface ScrollSpySidebarProps {
  title: string;
  items: ScrollSpyItem[];
}

export function ScrollSpySidebar({ title, items }: ScrollSpySidebarProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const updateActiveStage = () => {
      const vh = window.innerHeight;
      const viewportCenter = vh * 0.45;

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 100;
      if (nearBottom && items.length > 0) {
        setActiveId(items[items.length - 1].id);
        return;
      }

      let closestId = items[0]?.id ?? "";
      let closestDistance = Number.POSITIVE_INFINITY;

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const distance = Math.abs(sectionCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = item.id;
        }
      }

      if (closestId) {
        setActiveId(closestId);
      }
    };

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash && items.some((item) => item.id === initialHash)) {
      requestAnimationFrame(() => setActiveId(initialHash));
    } else {
      updateActiveStage();
    }

    window.addEventListener("scroll", updateActiveStage, { passive: true });
    window.addEventListener("resize", updateActiveStage, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveStage);
      window.removeEventListener("resize", updateActiveStage);
    };
  }, [items]);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      setActiveId(id);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      {/* Mobile / Tablet Sticky Pill Bar (Zero negative margins) */}
      <div className="sticky top-18 z-30 rounded-xl border border-slate-200 bg-white/95 p-2 shadow-xs backdrop-blur-md md:top-22 lg:hidden">
        <nav
          aria-label={`${title} navigation`}
          className="no-scrollbar flex gap-2 overflow-x-auto"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleClick(e, item.id)}
                className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? "border-[#0B2240] bg-[#0B2240] text-white shadow-xs"
                    : "border-slate-200 bg-[#F4F7FA] text-[#0B2240] hover:border-[#C59B27] hover:text-[#9A7611]"
                }`}
              >
                <span
                  className={`font-heading text-[11px] font-bold ${
                    isActive ? "text-[#E5C158]" : "text-[#C59B27]"
                  }`}
                >
                  {item.number}
                </span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Desktop Sticky Sidebar Card */}
      <aside className="hidden lg:col-span-3 lg:sticky lg:top-28 lg:block">
        <nav
          aria-label={`${title} navigation`}
          className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
        >
          <div className="border-b border-slate-100 px-3 pb-2.5 pt-1">
            <p className="text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              {title}
            </p>
          </div>

          <ul className="mt-2 space-y-1">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleClick(e, item.id)}
                    className={`flex items-center gap-3 rounded-lg border-l-4 px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "border-[#C59B27] bg-[#0B2240] text-white shadow-xs"
                        : "border-transparent text-[#0B2240] hover:bg-[#F4F7FA] hover:text-[#C59B27]"
                    }`}
                  >
                    <span
                      className={`font-heading text-xs font-bold tabular-nums ${
                        isActive ? "text-[#E5C158]" : "text-slate-400"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
