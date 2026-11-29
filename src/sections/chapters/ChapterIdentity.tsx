"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useScrollStore } from "@/lib/scrollStore";
import { chaptersConfig } from "@/content/chapters";
import { ArrowDown, Terminal, Dumbbell, Trophy } from "lucide-react";

interface Facet {
  key: string;
  index: string;
  title: string;
  pillar: string;
  description: string;
  icon: React.ReactNode;
}

const verifiedFacets: Facet[] = [
  {
    key: "code",
    index: "01",
    title: "CODE",
    pillar: "FULL-STACK & SYSTEMS",
    description: "Surgical execution, clean APIs, resilient data models, and zero speculative bloat.",
    icon: <Terminal size={16} className="text-silver-metallic" />,
  },
  {
    key: "lift",
    index: "02",
    title: "LIFT",
    pillar: "PHYSICAL DISCIPLINE",
    description: "Calisthenics mastery, progressive load control, and stamina for deep engineering focus.",
    icon: <Dumbbell size={16} className="text-silver-metallic" />,
  },
  {
    key: "dominate",
    index: "03",
    title: "DOMINATE",
    pillar: "TACTICAL FORESIGHT",
    description: "Millisecond decision velocity, dynamic adaptation, and strategic competitive execution.",
    icon: <Trophy size={16} className="text-silver-metallic" />,
  },
];

export const ChapterIdentity: React.FC = () => {
  const chapter = chaptersConfig[2];
  const scrollToChapter = useScrollStore((s) => s.scrollToChapter);

  return (
    <section
      id="identity"
      aria-label="Chapter 03: Identity Ethos"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 select-none overflow-hidden"
    >
      <Container className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Eyebrow */}
        <div className="flex items-center justify-between">
          <Eyebrow index={chapter.index} label="ETHOS &amp; DISCIPLINE" />
          <span className="font-mono text-[0.6875rem] text-muted tracking-widest uppercase">
            TRI-FACET IDENTITY
          </span>
        </div>

        {/* Center Content: Headline & 3 Editorial Pillars */}
        <div className="my-auto py-8">
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-white">
              {chapter.headline}
            </h2>
            <p className="mt-3 font-sans text-sm sm:text-base text-muted-light max-w-xl">
              &ldquo;{chapter.supportLine}&rdquo;
            </p>
          </div>

          {/* 3 Pillars Grid (Restrained Glass Panels, Glass Surface #3) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
            {verifiedFacets.map((facet) => (
              <div
                key={facet.key}
                data-cursor="hold"
                className="glass-surface p-6 rounded-2xl flex flex-col justify-between border border-white/[0.08] transition-transform duration-300 hover:scale-[1.02]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
                    <span className="font-mono text-xs font-semibold text-silver-metallic">
                      {facet.index}
                    </span>
                    {facet.icon}
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                    {facet.title}
                  </h3>
                  <div className="font-mono text-[0.6875rem] text-silver-dark uppercase tracking-wider mt-1 mb-3">
                    {facet.pillar}
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-muted-light leading-relaxed">
                    {facet.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar Action */}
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
                className="transition-transform group-hover:translate-y-0.5 text-silver-metallic"
              />
            </button>
            <span className="font-mono text-[0.625rem] text-muted border-l border-white/10 pl-3">
              CHAPTER 03 / 04
            </span>
          </div>

          <div className="font-mono text-[0.625rem] text-muted tracking-widest uppercase hidden sm:block">
            TACTICAL MASTERY IN SYSTEMS &bull; PHYSICAL DISCIPLINE
          </div>
        </div>
      </Container>
    </section>
  );
};
