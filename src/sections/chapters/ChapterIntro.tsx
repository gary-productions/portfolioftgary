"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useScrollStore } from "@/lib/scrollStore";
import { chaptersConfig } from "@/content/chapters";
import { ArrowDown } from "lucide-react";

export const ChapterIntro: React.FC = () => {
  const chapter = chaptersConfig[0];
  const scrollToChapter = useScrollStore((s) => s.scrollToChapter);

  return (
    <section
      id="intro"
      aria-label="Chapter 01: Introduction"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 select-none overflow-hidden"
    >
      <Container className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Eyebrow Strip */}
        <div className="flex items-center justify-between">
          <Eyebrow index={chapter.index} label="FULL-STACK DEVELOPER" />
          <div className="flex items-center gap-2 font-mono text-[0.6875rem] text-silver-metallic uppercase tracking-widest">
            <span className="h-1.5 w-1.5 rounded-full bg-silver-metallic animate-pulse" aria-hidden="true" />
            <span>MERN &bull; THREE.JS</span>
          </div>
        </div>

        {/* Center Huge Editorial Headline & King Breakthrough Staging */}
        <div className="my-auto max-w-4xl py-12">
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl font-black uppercase tracking-tighter text-white leading-[0.9]">
            <span className="block text-white">OM</span>
            <span className="block text-chrome">PAWAR</span>
          </h1>

          <div className="mt-6 flex items-center gap-3 font-mono text-xs text-silver-light">
            <span className="border border-white/10 bg-carbon/80 px-2.5 py-1 text-meta-xs text-silver-metallic uppercase">
              ROLE
            </span>
            <span className="tracking-wide">Full-Stack Developer (MERN)</span>
          </div>

          <p className="mt-4 font-sans text-sm sm:text-base text-muted-light max-w-md leading-relaxed">
            {chapter.supportLine}
          </p>
        </div>

        {/* Bottom Action Caption Panel (Glass Surface #3) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/[0.08] pt-6">
          <div className="glass-surface px-5 py-3 rounded-full flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToChapter(1)}
              data-cursor="view"
              data-magnetic="true"
              className="group inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-white hover:text-silver-metallic transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              <span>{chapter.action.label}</span>
              <ArrowDown
                size={13}
                aria-hidden="true"
                className="transition-transform group-hover:translate-y-0.5 text-silver-metallic"
              />
            </button>
            <span className="font-mono text-[0.625rem] text-muted border-l border-white/10 pl-3">
              01 / 04
            </span>
          </div>

          <div className="font-mono text-[0.625rem] text-muted tracking-widest uppercase hidden sm:block">
            SCROLL OR USE ARROW KEYS TO EXPLORE
          </div>
        </div>
      </Container>
    </section>
  );
};
