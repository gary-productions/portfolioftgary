"use client";

import React, { useState, useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useScrollStore } from "@/lib/scrollStore";
import { chaptersConfig } from "@/content/chapters";
import { Terminal, Dumbbell, Trophy, ArrowDown } from "lucide-react";

interface IdentityPillar {
  key: "CODE" | "LIFT" | "DOMINATE";
  word: string;
  stageIndex: number;
  label: string;
  line: string;
  icon: React.ReactNode;
}

const pillars: IdentityPillar[] = [
  {
    key: "CODE",
    word: "CODE.",
    stageIndex: 0,
    label: "ENGINEERING CRAFT",
    line: "Clean architecture, typed contracts, and minimal abstractions.",
    icon: <Terminal size={18} className="text-silver-metallic" aria-hidden="true" />,
  },
  {
    key: "LIFT",
    word: "LIFT.",
    stageIndex: 1,
    label: "PHYSICAL DISCIPLINE",
    line: "Physical discipline, precise control, and sustained engineering stamina.",
    icon: <Dumbbell size={18} className="text-silver-metallic" aria-hidden="true" />,
  },
  {
    key: "DOMINATE",
    word: "DOMINATE.",
    stageIndex: 2,
    label: "COMPETITIVE STANDARD",
    line: "Strategic foresight, decisive execution, and relentless personal standard.",
    icon: <Trophy size={18} className="text-silver-metallic" aria-hidden="true" />,
  },
];

export const ChapterIdentity: React.FC = () => {
  const chapter = chaptersConfig[2];
  const chapterLocalProgress = useScrollStore((s) => s.chapterLocalProgress);
  const currentChapterIndex = useScrollStore((s) => s.currentChapterIndex);
  const scrollToChapter = useScrollStore((s) => s.scrollToChapter);

  // Automatically compute staged active word from local scroll progression
  const [activeStage, setActiveStage] = useState<number>(0);

  useEffect(() => {
    if (currentChapterIndex === 2) {
      if (chapterLocalProgress < 0.35) {
        setActiveStage(0);
      } else if (chapterLocalProgress < 0.70) {
        setActiveStage(1);
      } else {
        setActiveStage(2);
      }
    }
  }, [currentChapterIndex, chapterLocalProgress]);

  const activePillar = pillars[activeStage] || pillars[0];

  return (
    <section
      id="identity"
      aria-label="Chapter 03: Identity Ethos — CODE. LIFT. DOMINATE."
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 select-none overflow-hidden content-visibility-auto"
    >
      <Container className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Eyebrow */}
        <div className="flex items-center justify-between">
          <Eyebrow index={chapter.index} label="ETHOS" />
          <div className="flex items-center gap-2 font-mono text-[0.6875rem] text-silver-metallic uppercase tracking-widest">
            <span>TRI-PILLAR DISCIPLINE</span>
            <span className="h-1.5 w-1.5 rounded-full bg-silver-metallic animate-pulse" aria-hidden="true" />
          </div>
        </div>

        {/* Center Content: Three Huge Staged Words with Scroll Climax */}
        <div className="my-auto py-8 max-w-5xl">
          <div className="flex flex-col gap-2 sm:gap-4 mb-8">
            {pillars.map((p, idx) => {
              const isActive = idx === activeStage;
              return (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  data-cursor="hold"
                  className="group text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                >
                  <span
                    className={`font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter transition-all duration-500 block ${
                      isActive
                        ? "text-white scale-[1.01] translate-x-1"
                        : "text-white/20 hover:text-white/40"
                    }`}
                  >
                    {p.word}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Staged Concept Line Glass Pill (Glass Surface #3) */}
          <div className="glass-surface p-5 sm:p-6 rounded-2xl border border-white/[0.12] max-w-xl transition-all duration-300">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-3">
              <span className="font-mono text-[0.625rem] text-silver-metallic uppercase tracking-widest font-semibold flex items-center gap-2">
                {activePillar.icon}
                <span>STAGE 0{activeStage + 1} {"//"} {activePillar.label}</span>
              </span>
              <span className="font-mono text-[0.625rem] text-muted tracking-wider">
                CORE PRINCIPLE
              </span>
            </div>
            <p className="font-sans text-sm sm:text-base text-white leading-relaxed">
              {activePillar.line}
            </p>
          </div>
        </div>

        {/* Bottom Bar: Action to Proceed to Contact */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/[0.08] pt-6">
          <div className="glass-surface px-5 py-3 rounded-full flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToChapter(3)}
              data-cursor="pointer"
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
              03 / 04
            </span>
          </div>

          <div className="font-mono text-[0.625rem] text-muted tracking-widest uppercase hidden sm:block">
            STAGE PROGRESSION VIA SCROLL POSITION
          </div>
        </div>
      </Container>
    </section>
  );
};
