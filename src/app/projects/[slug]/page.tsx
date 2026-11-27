import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projectsData } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, ExternalLink, Github, Terminal, CheckCircle2, AlertCircle } from "lucide-react";
import { StudioHeader } from "@/components/navigation/StudioHeader";
import { StudioFooter } from "@/components/footer/StudioFooter";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project Not Found // Om Pawar Studio" };

  return {
    title: `${project.title} // Case Study // Om Pawar Studio`,
    description: project.tagline,
  };
}

export default function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const project = projectsData.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-obsidian text-white">
      <StudioHeader />

      <article className="pt-28 sm:pt-36 pb-20">
        <Container>
          {/* Back Navigation Breadcrumb */}
          <div className="mb-10">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-meta-xs text-muted hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              <span>RETURN TO SELECTED WORKS</span>
            </Link>
          </div>

          {/* Header Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6 mb-12">
            <Eyebrow index={project.index} label={`${project.category} // ${project.year}`} />
            <div className="flex items-center gap-4">
              {project.githubUrl && project.githubUrl !== "#" && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-meta-xs text-silver-light hover:text-white"
                >
                  <Github size={14} />
                  <span>SOURCE REPO</span>
                </a>
              )}
              {project.liveUrl && project.liveUrl !== "#" && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-meta-xs text-silver-light hover:text-white"
                >
                  <ExternalLink size={14} />
                  <span>LIVE SYSTEM</span>
                </a>
              )}
            </div>
          </div>

          {/* Project Title & Lead Tagline */}
          <div className="max-w-4xl mb-16">
            <Heading as="h1" variant="title" tone="chrome">
              {project.title}
            </Heading>
            <p className="mt-4 font-display text-xl sm:text-2xl text-silver-light uppercase tracking-tight">
              {project.subtitle}
            </p>
            <p className="mt-6 font-sans text-lg text-muted leading-relaxed">
              {project.tagline}
            </p>
          </div>

          {/* Placeholder Banner if Applicable */}
          {project.isPlaceholder && (
            <div className="mb-16 border border-white/[0.12] bg-carbon-subtle p-6 font-mono text-xs text-silver-light flex items-start gap-3">
              <AlertCircle size={16} className="text-silver-metallic shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block mb-1">
                  STRUCTURED ARCHITECTURAL PLACEHOLDER
                </span>
                <p className="text-muted mb-2">
                  In strict accordance with project verification standards, this entry demonstrates the production case-study architecture.
                </p>
                <code className="text-silver-metallic bg-obsidian px-2 py-1 border border-white/10">
                  {project.placeholderNote}
                </code>
              </div>
            </div>
          )}

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 border-y border-white/[0.08] py-8">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-meta-xs text-muted">ROLE EXECUTED</span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white">
                {project.role}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-meta-xs text-muted">CHRONOLOGY</span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white">
                {project.year}
              </span>
            </div>
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col gap-1">
                <span className="font-mono text-meta-xs text-muted">{m.label}</span>
                <span className="font-mono text-lg sm:text-xl font-bold text-chrome">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          {/* Case Study Deep Dive: Problem, Architecture, Approach */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            {/* Left Column: Problem & Architecture */}
            <div className="lg:col-span-7 flex flex-col gap-12">
              <section>
                <Eyebrow label="01 // THE CHALLENGE" />
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-2 mb-4">
                  Problem Context
                </h3>
                <p className="font-sans text-base text-silver-light leading-relaxed">
                  {project.problem}
                </p>
              </section>

              <section>
                <Eyebrow label="02 // ARCHITECTURE" />
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-2 mb-4">
                  Systems Solution
                </h3>
                <p className="font-sans text-base text-silver-light leading-relaxed mb-6">
                  {project.architecture}
                </p>
                <div className="border border-white/[0.08] bg-carbon p-6 flex flex-col gap-3">
                  <span className="font-mono text-meta-xs text-muted uppercase tracking-widest">
                    CORE ENGINEERING APPROACH
                  </span>
                  <ul className="flex flex-col gap-3">
                    {project.approach.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 font-sans text-sm text-muted">
                        <CheckCircle2 size={16} className="text-silver-metallic shrink-0 mt-0.5" />
                        <span className="text-silver-light">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </div>

            {/* Right Column: Stack & Visual Frame */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {/* Technology Stack Matrix */}
              <div className="border border-white/[0.08] bg-carbon p-6 sm:p-8">
                <span className="font-mono text-meta-xs text-muted uppercase tracking-widest block mb-4">
                  [ VERIFIED TECH STACK ]
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 bg-obsidian px-3 py-1.5 font-mono text-xs text-silver-light"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tasteful Monochrome Architectural Wireframe */}
              <div className="relative aspect-video w-full border border-white/[0.08] bg-carbon-subtle flex flex-col items-center justify-center p-8 text-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.04)_0%,transparent_70%)]" />
                <Terminal size={32} className="text-silver-dark mb-3 relative z-10" />
                <span className="font-mono text-meta-xs text-silver-light tracking-widest uppercase relative z-10">
                  {project.title} {"//"} ARCHITECTURAL SCHEMATIC
                </span>
                <span className="font-mono text-[0.625rem] text-muted mt-1 relative z-10">
                  VERIFIED MONOCHROME SPECIFICATION
                </span>
              </div>
            </div>
          </div>

          <Divider notch label="END OF CASE STUDY" />

          {/* Bottom Call to Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-8">
            <Link href="/#projects">
              <Button variant="ghost" size="md">
                &larr; BACK TO ARCHIVE
              </Button>
            </Link>
            <a href="/#contact">
              <Button variant="primary" size="md">
                INITIATE COMMISSION &rarr;
              </Button>
            </a>
          </div>
        </Container>
      </article>

      <StudioFooter />
    </main>
  );
}
