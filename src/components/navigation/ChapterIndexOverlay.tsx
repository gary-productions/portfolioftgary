"use client";

import React, { useEffect, useRef } from "react";
import { useScrollStore } from "@/lib/scrollStore";
import { chaptersConfig } from "@/content/chapters";
import { X, ArrowRight } from "lucide-react";

export const ChapterIndexOverlay: React.FC = () => {
  const isIndexOpen = useScrollStore((s) => s.isIndexOpen);
  const setIndexOpen = useScrollStore((s) => s.setIndexOpen);
  const currentChapterIndex = useScrollStore((s) => s.currentChapterIndex);
  const scrollToChapter = useScrollStore((s) => s.scrollToChapter);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isIndexOpen) return;

    // Focus close button on open
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIndexOpen(false);
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        e.preventDefault();
        const idx = parseInt(e.key, 10) - 1;
        scrollToChapter(idx);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isIndexOpen, setIndexOpen, scrollToChapter]);

  if (!isIndexOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Table of Contents and Chapter Index"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-obsidian/95 backdrop-blur-2xl p-6 sm:p-12 transition-all duration-300"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-silver-metallic font-semibold">
            [ TABLE OF CONTENTS ]
          </span>
          <span className="font-mono text-meta-xs text-muted">04 CHAPTERS</span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setIndexOpen(false)}
          data-cursor="pointer"
          aria-label="Close Index"
          className="flex h-10 w-10 items-center justify-center border border-white/15 text-white hover:border-white hover:bg-white hover:text-obsidian transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
        >
          <X size={18} />
        </button>
      </div>

      {/* Chapter List */}
      <nav aria-label="Chapters" className="my-auto max-w-4xl w-full mx-auto py-8">
        <ul className="flex flex-col gap-6 sm:gap-8">
          {chaptersConfig.map((ch, idx) => {
            const isCurrent = idx === currentChapterIndex;
            return (
              <li key={ch.id}>
                <button
                  type="button"
                  onClick={() => scrollToChapter(idx)}
                  data-cursor="view"
                  className="group w-full flex flex-col sm:flex-row sm:items-baseline justify-between border-b border-white/[0.08] pb-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8">
                    <span
                      className={`font-mono text-sm sm:text-base font-semibold ${
                        isCurrent ? "text-silver-metallic" : "text-muted group-hover:text-silver-light"
                      }`}
                    >
                      {ch.index}
                    </span>
                    <div>
                      <h2
                        className={`font-display text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight transition-colors ${
                          isCurrent
                            ? "text-white"
                            : "text-muted-light group-hover:text-white"
                        }`}
                      >
                        {ch.headline}
                      </h2>
                      <p className="mt-1 font-mono text-xs text-muted max-w-md hidden sm:block">
                        {ch.supportLine}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 sm:mt-0 flex items-center gap-3">
                    {isCurrent && (
                      <span className="font-mono text-[0.625rem] text-silver-metallic border border-silver-metallic/30 px-2 py-0.5 uppercase tracking-widest">
                        CURRENT
                      </span>
                    )}
                    <span className="font-mono text-xs text-muted group-hover:text-white transition-colors flex items-center gap-1">
                      <span>{ch.action.label}</span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Footer Details */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/[0.08] pt-6 font-mono text-meta-xs text-muted">
        <div>USE KEYS [1 - 4] TO QUICK-JUMP &bull; [ESC] TO CLOSE</div>
        <div className="mt-2 sm:mt-0 text-silver-dark">OM PAWAR PORTFOLIO &bull; MONOCHROME</div>
      </div>
    </div>
  );
};
