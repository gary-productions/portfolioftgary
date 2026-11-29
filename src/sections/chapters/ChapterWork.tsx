"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { chaptersConfig } from "@/content/chapters";
import { projectsData } from "@/content/projects";
import { useScrollStore } from "@/lib/scrollStore";
import { ArrowUpRight, Grid, List, Layers } from "lucide-react";

export const ChapterWork: React.FC = () => {
  const chapter = chaptersConfig[1];
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"focused" | "overview">("focused");
  const setActiveProject = useScrollStore((s) => s.setActiveProject);

  const activeProject = projectsData[hoveredIdx] || projectsData[0];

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
      aria-label="Chapter 02: Selected Work"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 select-none overflow-hidden content-visibility-auto"
    >
      <Container className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Eyebrow Strip & View Mode Toggle */}
        <div className="flex items-center justify-between">
          <Eyebrow index={chapter.index} label="SELECTED WORK" />

          {/* Overview Toggle (Focused Split vs All Three Grid) */}
          <div className="glass-surface p-1 rounded-full flex items-center gap-1 border border-white/10">
            <button
              type="button"
              onClick={() => setViewMode("focused")}
              data-cursor="pointer"
              aria-label="Focused Index View"
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[0.625rem] uppercase tracking-wider transition-all duration-200 ${
                viewMode === "focused"
                  ? "bg-white text-obsidian font-bold"
                  : "text-muted hover:text-white"
              }`}
            >
              <List size={12} aria-hidden="true" />
              <span>INDEX</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("overview")}
              data-cursor="pointer"
              aria-label="All Three Projects Overview"
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[0.625rem] uppercase tracking-wider transition-all duration-200 ${
                viewMode === "overview"
                  ? "bg-white text-obsidian font-bold"
                  : "text-muted hover:text-white"
              }`}
            >
              <Grid size={12} aria-hidden="true" />
              <span>OVERVIEW</span>
            </button>
          </div>
        </div>

        {/* Center Content: Mode-Switched Project Presentation */}
        <div className="my-auto py-8">
          {viewMode === "focused" ? (
            /* FOCUSED SPLIT VIEW: Editorial Index (Left) + Architectural Preview Frame (Right) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Large-Type Numbered Project Index */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-mono text-xs text-silver-metallic font-bold">
                    0{hoveredIdx + 1} / 0{projectsData.length}
                  </span>
                  <span className="h-px w-10 bg-white/20" aria-hidden="true" />
                  <span className="font-mono text-[0.625rem] text-muted uppercase tracking-widest">
                    PROJECT ARCHIVE
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {projectsData.map((project, idx) => {
                    const isHovered = idx === hoveredIdx;
                    return (
                      <Link
                        key={project.id}
                        href={`/projects/${project.slug}`}
                        onMouseEnter={() => handleMouseEnter(idx)}
                        onFocus={() => handleMouseEnter(idx)}
                        onMouseLeave={handleMouseLeave}
                        data-cursor="view"
                        className={`group relative text-left p-5 rounded-2xl transition-all duration-300 border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver ${
                          isHovered
                            ? "glass-surface border-white/25 translate-x-1"
                            : "border-transparent hover:border-white/10 hover:bg-white/[0.02]"
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <div className="flex items-baseline gap-4 sm:gap-6">
                            <span
                              className={`font-mono text-sm sm:text-base font-bold transition-colors ${
                                isHovered ? "text-silver-metallic" : "text-muted"
                              }`}
                            >
                              {project.index}
                            </span>
                            <h2
                              className={`font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight transition-colors ${
                                isHovered ? "text-white" : "text-muted-light group-hover:text-white"
                              }`}
                            >
                              {project.title}
                            </h2>
                          </div>

                          <ArrowUpRight
                            size={18}
                            aria-hidden="true"
                            className={`shrink-0 transition-transform duration-300 ${
                              isHovered
                                ? "text-silver-metallic translate-x-0.5 -translate-y-0.5"
                                : "text-muted opacity-40 group-hover:opacity-100"
                            }`}
                          />
                        </div>

                        <div className="mt-2 pl-7 sm:pl-10">
                          <p className="font-sans text-xs sm:text-sm text-muted-light max-w-xl leading-relaxed">
                            {project.tagline}
                          </p>

                          {/* Stack Tags */}
                          <div className="mt-3 flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className={`font-mono text-[0.625rem] px-2 py-0.5 rounded border transition-colors ${
                                  isHovered
                                    ? "border-white/20 bg-obsidian/60 text-silver-light"
                                    : "border-white/5 bg-transparent text-muted"
                                }`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Architectural Preview Frame (Tasteful Monochrome Placeholder Frame) */}
              <div className="lg:col-span-5 hidden lg:block">
                <div className="glass-surface p-6 rounded-2xl border border-white/15 relative overflow-hidden group">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 font-mono text-[0.625rem] text-muted uppercase tracking-widest">
                    <span>{activeProject.index} {"//"} PROJECT PREVIEW</span>
                    <span className="text-silver-metallic">{activeProject.category}</span>
                  </div>

                  {/* Monochrome Geometric Frame */}
                  <div className="relative aspect-[16/10] w-full rounded-lg border border-white/10 bg-obsidian flex flex-col justify-between p-6 overflow-hidden">
                    {/* Corner Reticles */}
                    <div className="absolute top-2 left-2 font-mono text-[0.5rem] text-white/20 select-none">+</div>
                    <div className="absolute top-2 right-2 font-mono text-[0.5rem] text-white/20 select-none">+</div>
                    <div className="absolute bottom-2 left-2 font-mono text-[0.5rem] text-white/20 select-none">+</div>
                    <div className="absolute bottom-2 right-2 font-mono text-[0.5rem] text-white/20 select-none">+</div>

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-white tracking-widest">
                        {activeProject.title}
                      </span>
                      <span className="font-mono text-[0.625rem] text-silver-metallic border border-white/20 px-2 py-0.5">
                        {activeProject.year}
                      </span>
                    </div>

                    <div className="text-center py-4">
                      <span className="font-mono text-[0.6875rem] text-muted tracking-wider block">
                        MONOCHROME ARCHIVE FRAME
                      </span>
                      <span className="font-mono text-[0.5625rem] text-muted-dark tracking-widest uppercase block mt-1">
                        SCREENSHOT PENDING CONFIRMATION
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 justify-center">
                      {activeProject.stack.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[0.5625rem] text-silver-light border border-white/10 bg-carbon px-2 py-0.5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono text-[0.625rem] text-muted">
                      ROLE: {activeProject.role}
                    </span>
                    <Link
                      href={`/projects/${activeProject.slug}`}
                      data-cursor="view"
                      className="font-mono text-xs text-silver-metallic hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <span>VIEW DETAILS</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* OVERVIEW GRID VIEW: All Three Projects Displayed Concurrently */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
              {projectsData.map((project, idx) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  onMouseEnter={() => handleMouseEnter(idx)}
                  onFocus={() => handleMouseEnter(idx)}
                  onMouseLeave={handleMouseLeave}
                  data-cursor="view"
                  className="glass-surface p-6 rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                      <span className="font-mono text-xs font-bold text-silver-metallic">
                        {project.index}
                      </span>
                      <span className="font-mono text-[0.625rem] text-muted uppercase">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-white group-hover:text-chrome transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 font-sans text-xs text-muted-light leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="font-mono text-[0.625rem] text-silver-light">
                      {project.stack[0]} &bull; {project.stack[1]}
                    </span>
                    <span className="font-mono text-xs text-white group-hover:text-silver-metallic flex items-center gap-1 transition-colors">
                      <span>OPEN</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Action Caption Panel (Glass Surface #3) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-t border-white/[0.08] pt-6">
          <div className="glass-surface px-5 py-3 rounded-full flex items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-widest text-silver-light">
              CHAPTER 02 / 04
            </span>
            <span className="font-mono text-[0.625rem] text-muted border-l border-white/10 pl-3">
              03 VERIFIED WORKS
            </span>
          </div>

          <div className="font-mono text-[0.625rem] text-muted tracking-widest uppercase hidden sm:block">
            HOVER TO INSPECT &bull; CLICK TO VIEW CASE STUDY
          </div>
        </div>
      </Container>
    </section>
  );
};
