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
    // Sync with initial URL hash if present
    const initialHash = window.location.hash.replace("#", "");
    if (initialHash && items.some((item) => item.id === initialHash)) {
      const target = document.getElementById(initialHash);
      if (target) {
        requestAnimationFrame(() => {
          setActiveId(initialHash);
        });
      }
    }

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost intersecting section
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-120px 0px -55% 0px",
        threshold: [0, 0.15, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Handle bottom-of-page edge case so the final section highlights reliably
    const handleScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 120;
      if (nearBottom && items.length > 0) {
        setActiveId(items[items.length - 1].id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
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
    <aside className="lg:col-span-3 lg:sticky lg:top-28">
      {/* Mobile / Tablet Horizontal Scrollable Pill Bar */}
      <nav
        aria-label={`${title} navigation`}
        className="flex gap-2 overflow-x-auto pb-2 lg:hidden"
      >
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? "border-[#0B2240] bg-[#0B2240] text-white shadow-xs"
                  : "border-slate-200 bg-white text-[#0B2240] hover:border-[#C59B27] hover:text-[#9A7611]"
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

      {/* Desktop Sticky Sidebar Card */}
      <nav
        aria-label={`${title} navigation`}
        className="hidden rounded-xl border border-slate-200 bg-white p-3 shadow-sm lg:block"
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
  );
}
