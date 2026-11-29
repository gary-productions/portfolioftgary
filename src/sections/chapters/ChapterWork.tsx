"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { chaptersConfig } from "@/content/chapters";
import { useScrollStore } from "@/lib/scrollStore";
import { ArrowUpRight, Grid, List, Layers, ShieldCheck, Database, Smartphone } from "lucide-react";

interface ProjectEntry {
  number: string;
  index: number;
  title: string;
  category: string;
  stack: string[];
  summary: string;
  slug: string;
  icon: React.ReactNode;
  schematic: {
    layer1: string;
    layer2: string;
    layer3: string;
  };
}

const verifiedProjects: ProjectEntry[] = [
  {
    number: "01",
    index: 0,
    title: "SMRITI SAATHI",
    category: "OFFLINE AI &bull; FLUTTER",
    stack: ["Flutter", "Dart", "Local LLM", "SQLite"],
    summary: "AI-assisted caregiver application with offline-first local synchronization and high-accessibility UI.",
    slug: "om-pawar-studio",
    icon: <Smartphone size={18} className="text-silver-metallic" />,
    schematic: {
      layer1: "FLUTTER SECURE CLIENT",
      layer2: "LOCAL-FIRST PERSISTENCE (SQLITE)",
      layer3: "OFFLINE AI REASONING GATES",
    },
  },
  {
    number: "02",
    index: 1,
    title: "ROAR EXTREME",
    category: "MERN STACK &bull; BUSINESS PLATFORM",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    summary: "Production-deployed full-stack business application managing operational workflows end-to-end.",
    slug: "roar-extreme",
    icon: <Database size={18} className="text-silver-metallic" />,
    schematic: {
      layer1: "REACT SPA CLIENT LAYER",
      layer2: "EXPRESS RESTFUL ROUTING ENGINE",
      layer3: "MONGODB CLUSTER PERSISTENCE",
    },
  },
  {
    number: "03",
    index: 2,
    title: "NOTENEST",
    category: "FULL-STACK &bull; AUTH &bull; SEARCH",
    stack: ["React", "JWT Auth", "Multer", "MongoDB"],
    summary: "Full-stack notes platform with secure JWT sessions, binary file uploads, and full-text database queries.",
    slug: "notenest",
    icon: <ShieldCheck size={18} className="text-silver-metallic" />,
    schematic: {
      layer1: "STATELESS JWT AUTH MIDDLEWARE",
      layer2: "SERVER-SIDE MULTER BINARY STREAM",
      layer3: "MONGODB INDEXED SEARCH QUERY",
    },
  },
];

export const ChapterWork: React.FC = () => {
  const chapter = chaptersConfig[1];
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"focused" | "overview">("focused");
  const setActiveProject = useScrollStore((s) => s.setActiveProject);

  const activeProject = verifiedProjects[hoveredIdx] || verifiedProjects[0];

  const handleMouseEnter = (idx: number) => {
    setHoveredIdx(idx);
    setActiveProject(idx);
  };

  const handleMouseLeave = () => {
    setActiveProject(null);
  };

  return (
    <section
      id="work"
      aria-label="Chapter 02: Selected Systems Architecture"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 select-none overflow-hidden"
    >
      <Container className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Eyebrow Strip & View Mode Toggle */}
        <div className="flex items-center justify-between">
          <Eyebrow index={chapter.index} label="PRODUCTION ARCHIVES" />
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.6875rem] text-muted tracking-widest uppercase hidden sm:inline">
              0{hoveredIdx + 1} / 0{verifiedProjects.length}
            </span>
            {/* Overview Toggle Button */}
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "focused" ? "overview" : "focused")}
              data-cursor="pointer"
              aria-label="Toggle Project Overview Layout"
              className="glass-surface px-3 py-1.5 rounded-full flex items-center gap-1.5 font-mono text-[0.625rem] text-silver-metallic hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              {viewMode === "focused" ? <Grid size={12} /> : <List size={12} />}
              <span>{viewMode === "focused" ? "OVERVIEW" : "FOCUSED"}</span>
            </button>
          </div>
        </div>

        {/* Center Content: Editorial Index & Interactive Preview Frame */}
        <div className="my-auto py-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white">
              {chapter.headline}
            </h2>
            <p className="mt-3 font-sans text-sm sm:text-base text-muted-light">
              {chapter.supportLine}
            </p>
          </div>

          {viewMode === "focused" ? (
            /* FOCUSED SPLIT VIEW: Editorial Index (Left) + Architectural Preview Frame (Right) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-6xl">
              {/* Left Column: Project Index List (Glass Surface #3) */}
              <div className="lg:col-span-7 glass-surface p-4 sm:p-6 rounded-2xl border border-white/[0.08]">
                <div className="divide-y divide-white/[0.08]">
                  {verifiedProjects.map((proj) => {
                    const isSelected = proj.index === hoveredIdx;
                    return (
                      <Link
                        key={proj.number}
                        href={`/projects/${proj.slug}`}
                        onMouseEnter={() => handleMouseEnter(proj.index)}
                        onMouseLeave={handleMouseLeave}
                        onFocus={() => handleMouseEnter(proj.index)}
                        onBlur={handleMouseLeave}
                        data-cursor="view"
                        className={`group flex items-center justify-between py-5 px-3 sm:px-4 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                          isSelected ? "bg-white/[0.05]" : "hover:bg-white/[0.02]"
                        }`}
                      >
                        <div className="flex items-baseline gap-4 sm:gap-6">
                          <span
                            className={`font-mono text-xs font-bold transition-colors ${
                              isSelected
                                ? "text-silver-metallic"
                                : "text-muted group-hover:text-silver-light"
                            }`}
                          >
                            {proj.number}
                          </span>
                          <div>
                            <h3
                              className={`font-display text-lg sm:text-2xl font-bold uppercase tracking-tight transition-colors ${
                                isSelected
                                  ? "text-white"
                                  : "text-muted-light group-hover:text-white"
                              }`}
                            >
                              {proj.title}
                            </h3>
                            <p className="mt-1 font-mono text-[0.6875rem] text-muted-light line-clamp-1 max-w-md">
                              {proj.summary}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <ArrowUpRight
                            size={16}
                            className={`transition-all ${
                              isSelected
                                ? "text-white translate-x-0.5 -translate-y-0.5"
                                : "text-muted group-hover:text-white"
                            }`}
                          />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Architectural Schematic Preview Frame (Tasteful Monochrome Blueprint) */}
              <div className="lg:col-span-5 hidden lg:block">
                <div className="glass-surface p-6 rounded-2xl border border-white/[0.12] shadow-2xl relative overflow-hidden transition-all duration-300">
                  {/* Blueprint Header */}
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
                    <span className="font-mono text-[0.625rem] text-silver-metallic uppercase tracking-widest font-semibold flex items-center gap-1.5">
                      <Layers size={13} />
                      <span>{activeProject.number} {"//"} ARCHITECTURAL SCHEMATIC</span>
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-silver-metallic animate-pulse" />
                  </div>

                  {/* Blueprint Body */}
                  <div className="space-y-3 font-mono text-xs">
                    <div className="border border-white/[0.08] bg-obsidian/70 p-3 rounded-lg flex items-center justify-between">
                      <span className="text-[0.625rem] text-muted uppercase">TOP TIER</span>
                      <span className="text-white font-semibold">{activeProject.schematic.layer1}</span>
                    </div>
                    <div className="border border-white/[0.08] bg-obsidian/70 p-3 rounded-lg flex items-center justify-between">
                      <span className="text-[0.625rem] text-muted uppercase">CORE PIPELINE</span>
                      <span className="text-silver-light font-semibold">{activeProject.schematic.layer2}</span>
                    </div>
                    <div className="border border-white/[0.08] bg-obsidian/70 p-3 rounded-lg flex items-center justify-between">
                      <span className="text-[0.625rem] text-muted uppercase">PERSISTENCE</span>
                      <span className="text-silver-metallic font-semibold">{activeProject.schematic.layer3}</span>
                    </div>
                  </div>

                  {/* Stack Pill Tags */}
                  <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[0.5625rem] uppercase tracking-wider text-muted-light border border-white/[0.06] bg-obsidian/60 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Direct Link CTA */}
                  <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between font-mono text-[0.625rem] text-silver-dark">
                    <span>[ CLICK TO OPEN CASE STUDY ]</span>
                    <span className="text-silver-metallic">&rarr;</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* OVERVIEW GRID VIEW: Shows all projects at once */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
              {verifiedProjects.map((proj) => (
                <Link
                  key={proj.number}
                  href={`/projects/${proj.slug}`}
                  data-cursor="view"
                  className="glass-surface p-6 rounded-2xl border border-white/[0.08] flex flex-col justify-between hover:border-white/30 transition-all group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-4">
                      <span className="font-mono text-xs font-semibold text-silver-metallic">
                        {proj.number}
                      </span>
                      {proj.icon}
                    </div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-tight text-white group-hover:text-chrome transition-colors">
                      {proj.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs text-muted-light leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between font-mono text-meta-xs">
                    <span className="text-silver-dark uppercase tracking-wider">CASE STUDY</span>
                    <ArrowUpRight
                      size={14}
                      className="text-muted group-hover:text-white transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Bar Footer Details */}
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-6 font-mono text-meta-xs text-muted">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-silver-metallic" />
            <span className="uppercase tracking-widest">REAL SYSTEMS ARCHITECTURES ONLY</span>
          </div>
          <span className="text-silver-dark hidden sm:inline">
            ZERO FABRICATED METRICS &bull; PBR CHROME STAGE
          </span>
        </div>
      </Container>
    </section>
  );
};
