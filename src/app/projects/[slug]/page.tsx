import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projectsData } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Divider } from "@/components/ui/Divider";
import { Button } from "@/components/ui/Button";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle,
  GitBranch,
} from "lucide-react";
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

  const title = `${project.title} // Case Study // Om Pawar Studio`;
  const url = `/projects/${project.slug}`;

  return {
    title,
    description: project.tagline,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description: project.tagline,
      url,
      type: "article",
      images: [
        {
          url: "/assets/images/king-fallback.png",
          width: 1024,
          height: 1024,
          alt: `${project.title} — Om Pawar Digital Studio Case Study`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.tagline,
      images: ["/assets/images/king-fallback.png"],
    },
  };
}

export default function ProjectCaseStudyPage({ params }: ProjectPageProps) {
  const currentIndex = projectsData.findIndex((p) => p.slug === params.slug);
  const project = currentIndex >= 0 ? projectsData[currentIndex] : undefined;

  if (!project) {
    notFound();
  }

  const prevProject =
    projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.subtitle,
    description: project.tagline,
    datePublished: project.year,
    author: {
      "@type": "Person",
      name: "Om Pawar",
      url: "https://ompawar.studio",
    },
    keywords: project.stack.join(", "),
  };

  return (
    <main className="min-h-screen bg-obsidian text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />
      <StudioHeader />

      <article className="pt-28 sm:pt-36 pb-20">
        <Container>
          {/* Back Navigation Breadcrumb */}
          <div className="mb-10">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-meta-xs text-silver-light hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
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
                <Link
                  href={project.liveUrl}
                  className="inline-flex items-center gap-1.5 font-mono text-meta-xs text-silver-light hover:text-white"
                >
                  <ExternalLink size={14} />
                  <span>LIVE SYSTEM</span>
                </Link>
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
            <p className="mt-6 font-sans text-lg text-muted-light leading-relaxed">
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
                <p className="text-muted-light mb-2">
                  In strict accordance with project verification standards, this entry demonstrates the production case-study architecture without fabricated metrics.
                </p>
                <code className="text-silver-metallic bg-obsidian px-2 py-1 border border-white/10 inline-block">
                  {project.placeholderNote}
                </code>
              </div>
            </div>
          )}

          {/* Key Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 border-y border-white/[0.08] py-8">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-meta-xs text-muted-light">ROLE EXECUTED</span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white">
                {project.role}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-meta-xs text-muted-light">CHRONOLOGY</span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white">
                {project.year}
              </span>
            </div>
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col gap-1">
                <span className="font-mono text-meta-xs text-muted-light">{m.label}</span>
                <span className="font-mono text-lg sm:text-xl font-bold text-chrome">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          {/* Case Study Deep Dive */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            {/* Left Column: Context, Problem, Constraints, Architecture, Trade-offs, Outcome */}
            <div className="lg:col-span-7 flex flex-col gap-12">
              <section>
                <Eyebrow label="01 // CONTEXT & CHALLENGE" />
                <h2 className="font-display text-2xl font-bold uppercase text-white mt-2 mb-4">
                  Problem &amp; Constraints
                </h2>
                <p className="font-sans text-sm text-muted-light leading-relaxed mb-4">
                  {project.context}
                </p>
                <p className="font-sans text-base text-silver-light leading-relaxed mb-6">
                  {project.problem}
                </p>
                <div className="border border-white/[0.08] bg-carbon-subtle p-5">
                  <span className="font-mono text-meta-xs text-muted-light uppercase tracking-widest block mb-3">
                    SYSTEM CONSTRAINTS
                  </span>
                  <ul className="flex flex-col gap-2.5">
                    {project.constraints.map((c, idx) => (
                      <li key={idx} className="font-mono text-xs text-silver-light flex items-start gap-2.5">
                        <span className="text-silver-dark">0{idx + 1}.</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section>
                <Eyebrow label="02 // ARCHITECTURE & DECISIONS" />
                <h2 className="font-display text-2xl font-bold uppercase text-white mt-2 mb-4">
                  Systems Solution &amp; Trade-Offs
                </h2>
                <p className="font-sans text-base text-silver-light leading-relaxed mb-6">
                  {project.architecture}
                </p>
                <div className="border border-white/[0.08] bg-carbon p-6 flex flex-col gap-4 mb-6">
                  <span className="font-mono text-meta-xs text-muted-light uppercase tracking-widest">
                    KEY ARCHITECTURE DECISIONS
                  </span>
                  <ul className="flex flex-col gap-3">
                    {project.architectureDecisions.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 font-sans text-sm text-silver-light">
                        <CheckCircle2 size={16} className="text-silver-metallic shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-white/[0.08] bg-carbon-subtle p-6 flex flex-col gap-3">
                  <span className="font-mono text-meta-xs text-muted-light uppercase tracking-widest">
                    ENGINEERING TRADE-OFFS
                  </span>
                  <ul className="flex flex-col gap-2.5">
                    {project.tradeOffs.map((t, idx) => (
                      <li key={idx} className="font-sans text-sm text-muted-light leading-relaxed flex items-start gap-2.5">
                        <GitBranch size={14} className="text-silver-dark shrink-0 mt-1" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              <section>
                <Eyebrow label="03 // EXECUTION & RETROSPECTIVE" />
                <h2 className="font-display text-2xl font-bold uppercase text-white mt-2 mb-4">
                  Implementation, Outcome &amp; Next Iteration
                </h2>
                <ul className="flex flex-col gap-2.5 mb-6">
                  {project.implementationHighlights.map((item, idx) => (
                    <li key={idx} className="font-sans text-sm text-silver-light flex items-start gap-2.5">
                      <span className="font-mono text-xs text-silver-metallic mt-0.5">&rarr;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="border-l-2 border-silver-metallic pl-5 py-1 mb-6">
                  <span className="font-mono text-meta-xs text-muted-light block mb-1">
                    MEASURED OUTCOME
                  </span>
                  <p className="font-sans text-base text-white leading-relaxed">
                    {project.outcome}
                  </p>
                </div>
                <div className="border border-white/[0.08] bg-obsidian p-5">
                  <span className="font-mono text-meta-xs text-muted-light block mb-1">
                    WHAT I WOULD DO DIFFERENTLY
                  </span>
                  <p className="font-sans text-sm text-silver-light leading-relaxed">
                    {project.whatIDoDifferently}
                  </p>
                </div>
              </section>
            </div>

            {/* Right Column: Stack & Monochrome System Flow Diagram */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="border border-white/[0.08] bg-carbon p-6 sm:p-8">
                <span className="font-mono text-meta-xs text-muted-light uppercase tracking-widest block mb-4">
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

              {/* Monochrome Architectural Flow Diagram */}
              <div className="border border-white/[0.08] bg-carbon-subtle p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 mb-6">
                  <span className="font-mono text-meta-xs text-silver-light tracking-widest uppercase">
                    SYSTEM FLOW SCHEMATIC
                  </span>
                  <span className="font-mono text-[0.6875rem] text-muted-light">
                    {project.index}
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {project.diagramSteps.map((step, idx) => (
                    <React.Fragment key={step.code}>
                      <div className="border border-white/[0.1] bg-obsidian p-4 flex items-center justify-between gap-4">
                        <div>
                          <span className="font-mono text-[0.6875rem] text-silver-metallic block">
                            [{step.code}] {step.label}
                          </span>
                          <span className="font-sans text-xs text-muted-light">
                            {step.detail}
                          </span>
                        </div>
                        <span className="h-2 w-2 rounded-full bg-silver-metallic/60 shrink-0" />
                      </div>
                      {idx < project.diagramSteps.length - 1 && (
                        <div className="flex justify-center" aria-hidden="true">
                          <div className="h-4 w-px bg-white/20" />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Divider notch label="END OF CASE STUDY" />

          {/* Next / Previous Project Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-8 border-b border-white/[0.08] mb-8">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group border border-white/[0.08] bg-carbon p-5 hover:border-white/25 transition-colors flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              <span className="font-mono text-meta-xs text-muted-light flex items-center gap-1.5">
                <ArrowLeft size={12} />
                <span>PREVIOUS CASE STUDY</span>
              </span>
              <span className="font-display text-base font-bold uppercase text-white group-hover:text-silver-light transition-colors">
                {prevProject.index} {"//"} {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group border border-white/[0.08] bg-carbon p-5 hover:border-white/25 transition-colors flex flex-col items-start sm:items-end gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              <span className="font-mono text-meta-xs text-muted-light flex items-center gap-1.5">
                <span>NEXT CASE STUDY</span>
                <ArrowRight size={12} />
              </span>
              <span className="font-display text-base font-bold uppercase text-white group-hover:text-silver-light transition-colors">
                {nextProject.index} {"//"} {nextProject.title}
              </span>
            </Link>
          </div>

          {/* Bottom Call to Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-4">
            <Link href="/#projects">
              <Button variant="ghost" size="md">
                &larr; BACK TO ARCHIVE
              </Button>
            </Link>
            <Link href="/#contact">
              <Button variant="primary" size="md">
                INITIATE COMMISSION &rarr;
              </Button>
            </Link>
          </div>
        </Container>
      </article>

      <StudioFooter />
    </main>
  );
}
