"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { staggerSectionContent } from "@/lib/animations";

type SectionContentProps = {
  children: React.ReactNode;
  sectionKey: string;
  isActive: boolean;
};

export default function SectionContent({
  children,
  sectionKey,
  isActive,
}: SectionContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!isActive) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      staggerSectionContent(containerRef.current, reducedMotion);
    },
    { dependencies: [sectionKey, isActive], scope: containerRef }
  );

  return (
    <div className="h-dvh overflow-hidden px-5 pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)] md:px-12 md:pb-10 md:pl-24 md:pt-0 lg:px-16 lg:pl-28">
      <div
        ref={containerRef}
        className="h-full overflow-y-auto overscroll-y-contain [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col justify-center py-4 md:py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
