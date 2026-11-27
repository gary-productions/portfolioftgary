import React from "react";
import Link from "next/link";
import { projectsData } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ArrowUpRight, Terminal, AlertCircle } from "lucide-react";

export const ProjectsSection: React.FC = () => {
  return (
    <Section id="projects" hairlineTop spacing="spacious" className="bg-obsidian">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <Eyebrow index="02" label="PRODUCTION ARCHIVE & CASE STUDIES" />
            <Heading as="h2" variant="section" tone="white" className="mt-3">
              SELECTED WORKS
            </Heading>
          </div>
          <p className="font-mono text-xs text-muted max-w-sm uppercase tracking-wider">
            Large-scale case-study entries demonstrating architecture, measurable outcomes, and engineering rigor.
          </p>
        </div>

        {/* Full-Width Case-Study Cards */}
        <div className="flex flex-col gap-12 sm:gap-16">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="group relative border border-white/[0.08] bg-carbon transition-all duration-300 hover:border-white/[0.22] hover:bg-carbon-surface overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 p-8 sm:p-12 gap-8 items-start">
                {/* Left Metadata & Overview */}
                <div className="lg:col-span-7 flex flex-col justify-between h-full">
                  <div>
                    {/* Index, Category, Chronology */}
                    <div className="flex flex-wrap items-center gap-3 font-mono text-meta-xs text-silver-dark uppercase tracking-widest mb-4">
                      <span className="text-silver-metallic font-semibold">[{project.index}]</span>
                      <span className="h-1 w-1 rounded-full bg-white/40" />
                      <span>{project.category}</span>
                      <span className="h-1 w-1 rounded-full bg-white/40" />
                      <span>{project.year}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white group-hover:text-chrome transition-colors mb-3">
                      {project.title}
                    </h3>
                    <p className="font-display text-sm sm:text-base font-semibold text-silver-light uppercase tracking-wide mb-6">
                      {project.subtitle}
                    </p>

                    <p className="font-sans text-sm sm:text-base text-muted-light leading-relaxed mb-8 max-w-xl">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Tech Stack Tags & CTA */}
                  <div>
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/[0.08] bg-obsidian px-3 py-1 font-mono text-xs text-silver-light"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-6">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 border border-white/[0.18] bg-white text-obsidian px-6 py-3 font-mono text-xs uppercase tracking-widest font-semibold hover:bg-silver-light transition-all"
                      >
                        <span>VIEW CASE STUDY</span>
                        <ArrowUpRight size={14} />
                      </Link>

                      {project.isPlaceholder && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[0.625rem] text-silver-dark uppercase tracking-wider">
                          <AlertCircle size={12} className="text-silver-metallic" />
                          <span>ARCHITECTURAL SLICE</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Visual Frame / Metrics Box */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  {/* Schematic Terminal Visual */}
                  <div className="relative aspect-[16/10] w-full border border-white/[0.08] bg-obsidian flex flex-col justify-between p-6 overflow-hidden">
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-meta-xs text-muted">
                      <span className="flex items-center gap-2">
                        <Terminal size={12} />
                        <span>SPEC // {project.slug}</span>
                      </span>
                      <span>STATUS: ONLINE</span>
                    </div>

                    <div className="my-auto py-4">
                      <p className="font-mono text-xs text-silver-light leading-relaxed">
                        &gt; ARCHITECTURE: {project.architecture.slice(0, 140)}...
                      </p>
                    </div>

                    <div className="border-t border-white/[0.08] pt-3 font-mono text-[0.625rem] text-muted-light flex justify-between">
                      <span>{project.isPlaceholder ? "PLACEHOLDER BLUEPRINT" : "VERIFIED SPECIFICATION"}</span>
                      <span>{project.role}</span>
                    </div>
                  </div>

                  {/* Highlights Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="border border-white/[0.08] bg-carbon p-4 flex flex-col gap-1"
                      >
                        <span className="font-mono text-meta-xs text-muted">{m.label}</span>
                        <span className="font-mono text-lg font-bold text-chrome">{m.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
};
