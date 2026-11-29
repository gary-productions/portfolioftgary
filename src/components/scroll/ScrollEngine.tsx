"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useScrollStore } from "@/lib/scrollStore";
import { chaptersConfig } from "@/content/chapters";

const ENABLE_HOLD_DRAG = true;

export const ScrollEngine: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const setScrollMetrics = useScrollStore((s) => s.setScrollMetrics);
  const setLenis = useScrollStore((s) => s.setLenis);
  const scrollToChapter = useScrollStore((s) => s.scrollToChapter);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Initialize Lenis smooth scroll (native touch on mobile for zero jank)
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.0,
      syncTouch: false,
    });

    setLenis(lenis);

    let animationFrameId: number;

    function raf(time: number) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    // 2. Bind Lenis scroll to global scroll store
    const onScroll = (e: { scroll: number; limit: number; velocity: number; direction: number }) => {
      const progress = e.limit > 0 ? e.scroll / e.limit : 0;
      setScrollMetrics(progress, e.velocity, e.direction as 1 | -1 | 0);
    };

    lenis.on("scroll", onScroll);

    // 3. Sync URL Hash based on visible chapter via IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const index = chaptersConfig.findIndex((ch) => ch.id === id);
            if (index !== -1 && window.history.replaceState) {
              window.history.replaceState(null, "", `#${id}`);
            }
          }
        });
      },
      { threshold: 0.45 }
    );

    chaptersConfig.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    // 4. Initial Hash Check
    if (typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.replace("#", "");
      const targetIdx = chaptersConfig.findIndex((ch) => ch.id === targetId);
      if (targetIdx !== -1) {
        setTimeout(() => {
          scrollToChapter(targetIdx);
        }, 150);
      }
    }

    // 5. Optional Desktop "Hold and Drag" Scroll Enhancement
    let isDragging = false;
    let startY = 0;
    let startScroll = 0;

    const onMouseDown = (e: MouseEvent) => {
      // Only trigger on desktop background / empty regions, never on interactive controls or inputs
      const target = e.target as HTMLElement | null;
      if (
        !ENABLE_HOLD_DRAG ||
        e.button !== 0 ||
        target?.closest("a, button, input, textarea, select, [data-interactive]")
      ) {
        return;
      }

      isDragging = true;
      startY = e.clientY;
      startScroll = lenis.scroll;
      document.body.style.userSelect = "none";
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaY = e.clientY - startY;
      // Inverted drag to scroll
      lenis.scrollTo(startScroll - deltaY * 2, { immediate: true });
    };

    const onMouseUp = () => {
      if (!isDragging) return;
      isDragging = false;
      document.body.style.userSelect = "";
    };

    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      setLenis(null);
      observer.disconnect();
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [setScrollMetrics, setLenis, scrollToChapter]);

  return <div ref={containerRef}>{children}</div>;
};
