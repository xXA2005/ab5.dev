"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { TRANSITION_DURATION_MS, sections } from "@/lib/sectionThemes";

const SWIPE_THRESHOLD = 50;
const WHEEL_THRESHOLD = 30;

export function useSectionNavigation() {
  const [currentSection, setCurrentSection] = useState(0);
  const currentSectionRef = useRef(0);
  const isTransitioningRef = useRef(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navigateTo = useCallback((index: number) => {
    const current = currentSectionRef.current;
    if (index < 0 || index >= sections.length || index === current) return;

    isTransitioningRef.current = true;
    currentSectionRef.current = index;
    setCurrentSection(index);

    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      isTransitioningRef.current = false;
    }, TRANSITION_DURATION_MS);
  }, []);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isTransitioningRef.current) return;

      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < WHEEL_THRESHOLD) return;

      e.preventDefault();

      const current = currentSectionRef.current;
      if (delta > 0 && current < sections.length - 1) {
        navigateTo(current + 1);
      } else if (delta < 0 && current > 0) {
        navigateTo(current - 1);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0]?.clientX ?? 0;
      touchStartY.current = e.touches[0]?.clientY ?? 0;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isTransitioningRef.current) return;

      const endX = e.changedTouches[0]?.clientX ?? 0;
      const endY = e.changedTouches[0]?.clientY ?? 0;
      const deltaX = touchStartX.current - endX;
      const deltaY = touchStartY.current - endY;

      if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
      if (Math.abs(deltaX) <= Math.abs(deltaY)) return;

      const current = currentSectionRef.current;

      if (deltaX > 0 && current < sections.length - 1) {
        navigateTo(current + 1);
      } else if (deltaX < 0 && current > 0) {
        navigateTo(current - 1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [navigateTo]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  return {
    currentSection,
    goToSection: navigateTo,
  };
}
