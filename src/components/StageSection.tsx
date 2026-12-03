"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface StageSectionProps {
  id: string;
  children: ReactNode;
  defaultVisible?: boolean;
}

type StagePosition = "above" | "active" | "below";

export function StageSection({
  id,
  children,
  defaultVisible = false,
}: StageSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [position, setPosition] = useState<StagePosition>(
    defaultVisible ? "active" : "below"
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updatePosition = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const isMobile = window.innerWidth < 1024;

      if (isMobile) {
        // Gentle thresholds on mobile so tall stacked cards remain readable
        if (rect.bottom < 80) {
          setPosition("above");
        } else if (rect.top > vh * 0.92) {
          setPosition("below");
        } else {
          setPosition("active");
        }
      } else {
        if (rect.bottom < vh * 0.22) {
          setPosition("above");
        } else if (rect.top > vh * 0.82) {
          setPosition("below");
        } else {
          setPosition("active");
        }
      }
    };

    updatePosition();

    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition, { passive: true });

    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, []);

  const motionClasses =
    position === "active"
      ? "opacity-100 translate-y-0 scale-100"
      : position === "above"
      ? "opacity-0 -translate-y-6 scale-[0.98]"
      : "opacity-0 translate-y-8 scale-[0.98]";

  return (
    <section
      ref={ref}
      id={id}
      className="scroll-mt-32 py-8 sm:py-10 lg:scroll-mt-24 lg:flex lg:min-h-[82vh] lg:flex-col lg:justify-center lg:py-16"
    >
      <div
        className={`transition-all duration-700 ease-out will-change-transform motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 ${motionClasses}`}
      >
        {children}
      </div>
    </section>
  );
}
