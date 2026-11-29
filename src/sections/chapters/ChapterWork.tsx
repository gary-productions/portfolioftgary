"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { chaptersConfig } from "@/content/chapters";
import { ArrowUpRight } from "lucide-react";

interface ProjectEntry {
  number: string;
  title: string;
  stack: string;
  summary: string;
  slug: string;
}

const verifiedProjects: ProjectEntry[] = [
  {
    number: "01",
    title: "SMRITI SAATHI",
    stack: "FLUTTER &bull; OFFLINE-FIRST &bull; AI",
    summary: "AI-assisted caregiver application with offline-first local synchronization.",
    slug: "om-pawar-studio", // Or direct project route
  },
  {
    number: "02",
    title: "ROAR EXTREME",
    stack: "REACT &bull; NODE.JS &bull; MONGODB",
    summary: "Production-deployed full-stack business management application.",
    slug: "roar-extreme",
  },
  {
    number: "03",
    title: "NOTENEST",
    stack: "REACT &bull; JWT &bull; MULTER &bull; MONGODB",
    summary: "Full-stack notes platform with secure auth, binary file uploads, and search.",
    slug: "notenest",
  },
];

export const ChapterWork: React.FC = () => {
  const chapter = chaptersConfig[1];

  return (
    <section
      id="work"
      aria-label="Chapter 02: Selected Works"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 select-none overflow-hidden"
    >
      <Container className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Eyebrow */}
        <div className="flex items-center justify-between">
          <Eyebrow index={chapter.index} label="PRODUCTION ARCHIVES" />
          <span className="font-mono text-[0.6875rem] text-muted tracking-widest uppercase">
            3 VERIFIED SYSTEMS
          </span>
        </div>

        {/* Center Content: Headline & Project Rows (Glass Surface #3) */}
        <div className="my-auto py-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-white">
              {chapter.headline}
            </h2>
            <p className="mt-3 font-sans text-sm sm:text-base text-muted-light">
              {chapter.supportLine}
            </p>
          </div>

          {/* Project List (Restrained Glass Panel) */}
          <div className="glass-surface p-4 sm:p-6 rounded-2xl max-w-4xl border border-white/[0.08]">
            <div className="divide-y divide-white/[0.08]">
              {verifiedProjects.map((proj) => (
                <Link
                  key={proj.number}
                  href={`/projects/${proj.slug}`}
                  data-cursor="view"
                  className="group flex flex-col sm:flex-row sm:items-center justify-between py-5 first:pt-2 last:pb-2 transition-colors hover:bg-white/[0.02] px-3 sm:px-4 rounded-lg focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono text-xs font-semibold text-silver-metallic/60 group-hover:text-silver-metallic transition-colors">
                      {proj.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-chrome transition-colors">
                        {proj.title}
                      </h3>
                      <p className="mt-1 font-mono text-[0.6875rem] text-muted-light line-clamp-1">
                        {proj.summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 sm:mt-0 flex items-center justify-between sm:justify-end gap-4">
                    <span
                      className="font-mono text-[0.625rem] text-silver-dark tracking-wider uppercase"
                      dangerouslySetInnerHTML={{ __html: proj.stack }}
                    />
                    <ArrowUpRight
                      size={16}
                      className="text-muted group-hover:text-white transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar Action */}
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-6 font-mono text-meta-xs text-muted">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-silver-metallic" />
            <span className="uppercase tracking-widest">DETAILED CASE STUDIES AVAILABLE</span>
          </div>
          <Link
            href="/projects/roar-extreme"
            data-cursor="pointer"
            className="text-silver-light hover:text-white transition-colors uppercase tracking-widest"
          >
            EXPLORE IN DEPTH &rarr;
          </Link>
        </div>
      </Container>
    </section>
  );
};
