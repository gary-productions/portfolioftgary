"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useScrollStore } from "@/lib/scrollStore";
import { chaptersConfig } from "@/content/chapters";
import { ChevronUp, ChevronDown, List, Mail } from "lucide-react";

export const MinimalHUD: React.FC = () => {
  const currentChapterIndex = useScrollStore((s) => s.currentChapterIndex);
  const globalProgress = useScrollStore((s) => s.globalProgress);
  const scrollToChapter = useScrollStore((s) => s.scrollToChapter);
  const scrollToNext = useScrollStore((s) => s.scrollToNext);
  const scrollToPrev = useScrollStore((s) => s.scrollToPrev);
  const toggleIndex = useScrollStore((s) => s.toggleIndex);
  const isIntroActive = useScrollStore((s) => s.isIntroActive);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const onKeyDown = (e: KeyboardEvent) => {
      // Don't intercept when user is typing in form inputs
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT"
      ) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        scrollToNext();
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        scrollToPrev();
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        scrollToChapter(idx);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [scrollToNext, scrollToPrev, scrollToChapter]);

  if (!mounted || isIntroActive) return null;

  const activeChapter = chaptersConfig[currentChapterIndex] || chaptersConfig[0];
  const totalChapters = chaptersConfig.length;

  return (
    <>
      {/* ============================================================ */}
      {/* 1. TOP MINIMAL NAVIGATION PILL (GLASS SURFACE #1)            */}
      {/* ============================================================ */}
      <header
        aria-label="Studio HUD"
        className="fixed top-5 left-0 right-0 z-40 px-5 sm:px-8 pointer-events-none"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          {/* Top-Left: Wordmark */}
          <Link
            href="#intro"
            onClick={(e) => {
              e.preventDefault();
              scrollToChapter(0);
            }}
            data-cursor="pointer"
            data-magnetic="true"
            className="pointer-events-auto group glass-surface px-4 py-2 rounded-full flex items-center gap-2.5 transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-silver-metallic animate-pulse" />
            <span className="font-display text-xs sm:text-sm font-extrabold tracking-tight text-white uppercase group-hover:text-chrome transition-colors">
              OM PAWAR
            </span>
          </Link>

          {/* Top-Right: Minimal Nav Actions (Max 3 items) */}
          <nav
            aria-label="Primary Chapters"
            className="pointer-events-auto glass-surface px-3 sm:px-4 py-1.5 sm:py-2 rounded-full flex items-center gap-4 sm:gap-6"
          >
            <button
              type="button"
              onClick={() => scrollToChapter(1)}
              data-cursor="pointer"
              className="font-mono text-[0.6875rem] uppercase tracking-widest text-muted hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              WORK
            </button>

            <button
              type="button"
              onClick={() => scrollToChapter(3)}
              data-cursor="pointer"
              className="font-mono text-[0.6875rem] uppercase tracking-widest text-muted hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              CONTACT
            </button>

            <button
              type="button"
              onClick={toggleIndex}
              data-cursor="pointer"
              data-magnetic="true"
              aria-label="Toggle Chapter Index Overlay"
              className="flex items-center gap-1.5 border-l border-white/10 pl-3 sm:pl-4 font-mono text-[0.6875rem] uppercase tracking-widest text-silver-metallic hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              <List size={13} />
              <span>INDEX</span>
            </button>
          </nav>
        </div>
      </header>

      {/* ============================================================ */}
      {/* 2. BOTTOM CHAPTER HUD & PROGRESS (GLASS SURFACE #2)          */}
      {/* ============================================================ */}
      <footer
        aria-label="Chapter Controls"
        className="fixed bottom-5 left-0 right-0 z-40 px-5 sm:px-8 pointer-events-none"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* Bottom-Left: Chapter Counter Pill */}
          <div className="pointer-events-auto glass-surface px-3.5 py-2 rounded-full flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-white tracking-wider">
              {activeChapter.index} <span className="text-muted">/ 0{totalChapters}</span>
            </span>
            <span className="hidden sm:inline font-mono text-[0.625rem] text-silver-metallic/80 tracking-widest uppercase border-l border-white/10 pl-2.5">
              {activeChapter.label}
            </span>
          </div>

          {/* Bottom-Center: Hairline Progress Indicator */}
          <div className="hidden md:flex flex-1 max-w-xs items-center gap-3 px-4">
            <div className="h-[2px] w-full bg-white/10 overflow-hidden rounded-full">
              <div
                className="h-full bg-silver-metallic transition-all duration-150 ease-out"
                style={{ width: `${Math.round(globalProgress * 100)}%` }}
              />
            </div>
            <span className="font-mono text-[0.625rem] text-muted tracking-wider tabular-nums">
              {Math.round(globalProgress * 100)}%
            </span>
          </div>

          {/* Bottom-Right: Step Controls & Direct Email CTA */}
          <div className="pointer-events-auto flex items-center gap-2">
            <a
              href="mailto:ompawar2897@gmail.com"
              data-cursor="pointer"
              aria-label="Direct Email"
              className="hidden sm:inline-flex items-center gap-2 glass-surface px-3.5 py-2 rounded-full font-mono text-[0.6875rem] text-silver-light hover:text-white hover:border-white/20 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              <Mail size={12} className="text-silver-metallic" />
              <span className="tracking-wider">ompawar2897@gmail.com</span>
            </a>

            {/* Prev/Next Buttons */}
            <div className="glass-surface p-1 rounded-full flex items-center gap-0.5">
              <button
                type="button"
                onClick={scrollToPrev}
                disabled={currentChapterIndex === 0}
                data-cursor="pointer"
                aria-label="Previous Chapter"
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
              >
                <ChevronUp size={14} />
              </button>
              <button
                type="button"
                onClick={scrollToNext}
                disabled={currentChapterIndex === totalChapters - 1}
                data-cursor="pointer"
                aria-label="Next Chapter"
                className="flex h-7 w-7 items-center justify-center rounded-full text-muted hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
              >
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
