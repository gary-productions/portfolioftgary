"use client";

import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { chaptersConfig } from "@/content/chapters";
import { Mail, ArrowUpRight, Github, Linkedin, GraduationCap, Briefcase } from "lucide-react";

export const ChapterContact: React.FC = () => {
  const chapter = chaptersConfig[3];
  const directEmail = "ompawar2897@gmail.com";

  return (
    <section
      id="contact"
      aria-label="Chapter 04: Contact"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 select-none overflow-hidden content-visibility-auto"
    >
      <Container className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Eyebrow */}
        <div className="flex items-center justify-between">
          <Eyebrow index={chapter.index} label="CONTACT" />
          <span className="font-mono text-[0.6875rem] text-silver-metallic uppercase tracking-widest">
            AVAILABLE FOR HIRE
          </span>
        </div>

        {/* Center Content: Two Column Minimal Layout */}
        <div className="my-auto py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-5xl">
            {/* Left Column: Headline & Primary Action */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white leading-none">
                {chapter.headline}
              </h2>
              <p className="mt-4 font-sans text-sm sm:text-base text-muted-light max-w-lg leading-relaxed">
                {chapter.supportLine}
              </p>

              {/* Primary Action Button (Single Primary Email on Page) */}
              <div className="mt-8">
                <a
                  href={`mailto:${directEmail}`}
                  data-cursor="pointer"
                  data-magnetic="true"
                  className="group inline-flex items-center gap-3 border border-white/20 bg-white text-obsidian px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-widest hover:bg-silver hover:border-white transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver rounded-full"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>SEND EMAIL</span>
                  <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {/* Secondary Verified Channels */}
              <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-xs">
                <a
                  href="https://github.com/gary-production-ft"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 text-silver-light hover:text-white transition-colors"
                >
                  <Github size={15} aria-hidden="true" />
                  <span>GITHUB</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/om-pawar-b6337b320/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 text-silver-light hover:text-white transition-colors"
                >
                  <Linkedin size={15} aria-hidden="true" />
                  <span>LINKEDIN</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Verified Background & Education (Glass Surface #3) */}
            <div className="lg:col-span-5">
              <div className="glass-surface p-6 sm:p-8 rounded-2xl border border-white/10 flex flex-col gap-6">
                <div>
                  <span className="font-mono text-[0.625rem] text-muted uppercase tracking-widest block mb-1">
                    VERIFIED BACKGROUND
                  </span>
                  <h3 className="font-display text-lg font-bold uppercase text-white">
                    Education &amp; Experience
                  </h3>
                </div>

                <div className="flex flex-col gap-4">
                  {/* Verified Education */}
                  <div className="border border-white/10 bg-obsidian/60 p-4 rounded-xl flex items-start gap-3">
                    <GraduationCap size={18} className="text-silver-metallic shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-mono text-[0.625rem] text-muted uppercase tracking-wider block">
                        EDUCATION
                      </span>
                      <span className="font-sans text-sm font-semibold text-white block">
                        KBTCOE
                      </span>
                      <span className="font-sans text-xs text-silver-light">
                        Engineering
                      </span>
                    </div>
                  </div>

                  {/* Verified Experience */}
                  <div className="border border-white/10 bg-obsidian/60 p-4 rounded-xl flex items-start gap-3">
                    <Briefcase size={18} className="text-silver-metallic shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <span className="font-mono text-[0.625rem] text-muted uppercase tracking-wider block">
                        EXPERIENCE
                      </span>
                      <span className="font-sans text-sm font-semibold text-white block">
                        Sumago Infotech
                      </span>
                      <span className="font-sans text-xs text-silver-light">
                        MERN Stack Internship
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <span className="font-mono text-[0.625rem] text-silver-dark uppercase tracking-widest block">
                    LOCATION: INDIA &bull; REMOTE COMPATIBLE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Minimal Footer (Name, Year, Links — No filler) */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/[0.08] pt-6 font-mono text-meta-xs text-muted">
          <div>&copy; {new Date().getFullYear()} OM PAWAR</div>
          <nav aria-label="Footer Nav" className="flex items-center gap-6 mt-3 sm:mt-0">
            <Link href="/#intro" className="text-silver-light hover:text-white transition-colors">
              HOME
            </Link>
            <Link href="/#work" className="text-silver-light hover:text-white transition-colors">
              WORK
            </Link>
            <Link href="/#identity" className="text-silver-light hover:text-white transition-colors">
              ETHOS
            </Link>
            <a
              href="mailto:ompawar2897@gmail.com"
              className="text-silver-light hover:text-white transition-colors"
            >
              EMAIL
            </a>
          </nav>
        </div>
      </Container>
    </section>
  );
};
