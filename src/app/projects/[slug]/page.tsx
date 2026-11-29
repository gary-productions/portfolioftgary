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
} from "lucide-react";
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
  if (!project) return { title: "Project Not Found // Om Pawar" };

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ompawar.dev";
  const title = `${project.title} — Case Study // Om Pawar`;
  const url = `${siteUrl}/projects/${project.slug}`;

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
          url: `${siteUrl}/assets/images/king-fallback.png`,
          width: 1024,
          height: 1024,
          alt: `${project.title} — Case Study`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.tagline,
      images: [`${siteUrl}/assets/images/king-fallback.png`],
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

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ompawar.dev";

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
      url: siteUrl,
    },
    keywords: project.stack.join(", "),
  };

  return (
    <main className="min-h-screen bg-obsidian text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />

      {/* Minimal Header */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/[0.08] bg-obsidian/85 backdrop-blur-md py-4">
        <Container className="flex items-center justify-between">
          <Link
            href="/"
            className="font-display text-sm font-extrabold uppercase tracking-tight text-white hover:text-chrome transition-colors"
          >
            OM PAWAR
          </Link>
          <Link
            href="/#work"
            className="font-mono text-meta-xs text-silver-light hover:text-white transition-colors flex items-center gap-2"
          >
            <ArrowLeft size={13} />
            <span>RETURN TO WORK</span>
          </Link>
        </Container>
      </header>

      <article className="pt-28 sm:pt-36 pb-20">
        <Container>
          {/* Back Navigation Breadcrumb */}
          <div className="mb-10">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 font-mono text-meta-xs text-silver-light hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              <ArrowLeft size={14} />
              <span>RETURN TO SELECTED WORK</span>
            </Link>
          </div>

          {/* Header Metadata Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6 mb-12">
            <Eyebrow index={project.index} label={`${project.category} // ${project.year}`} />
            <div className="flex items-center gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-meta-xs text-silver-light hover:text-white transition-colors"
                >
                  <Github size={14} />
                  <span>SOURCE REPO</span>
                </a>
              )}
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  className="inline-flex items-center gap-1.5 font-mono text-meta-xs text-silver-light hover:text-white transition-colors"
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

          {/* Verified Technical Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-16 border-y border-white/[0.08] py-8">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-meta-xs text-muted-light">ROLE</span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white">
                {project.role}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-meta-xs text-muted-light">YEAR</span>
              <span className="font-sans text-sm sm:text-base font-semibold text-white">
                {project.year}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-meta-xs text-muted-light">CATEGORY</span>
              <span className="font-mono text-sm sm:text-base font-bold text-silver-metallic">
                {project.category}
              </span>
            </div>
          </div>

          {/* Technology Stack Specification */}
          <section className="mb-20">
            <Eyebrow label="01 // VERIFIED TECH STACK" />
            <h2 className="font-display text-2xl font-bold uppercase text-white mt-2 mb-6">
              Technologies &amp; Libraries
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {project.stack.map((tech) => (
                <div
                  key={tech}
                  className="border border-white/10 bg-carbon px-4 py-2 font-mono text-xs text-silver-light flex items-center gap-2"
                >
                  <CheckCircle2 size={13} className="text-silver-metallic" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          </section>

          <Divider notch label="END OF CASE STUDY" />

          {/* Next / Previous Project Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-8 border-b border-white/[0.08] mb-8">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group border border-white/[0.08] bg-carbon p-5 hover:border-white/25 transition-colors flex flex-col gap-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
            >
              <span className="font-mono text-meta-xs text-muted-light flex items-center gap-1.5">
                <ArrowLeft size={12} />
                <span>PREVIOUS PROJECT</span>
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
                <span>NEXT PROJECT</span>
                <ArrowRight size={12} />
              </span>
              <span className="font-display text-base font-bold uppercase text-white group-hover:text-silver-light transition-colors">
                {nextProject.index} {"//"} {nextProject.title}
              </span>
            </Link>
          </div>

          {/* Bottom Call to Action */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 py-4">
            <Link href="/#work">
              <Button variant="ghost" size="md">
                &larr; BACK TO WORK
              </Button>
            </Link>
            <Link href="/#contact">
              <Button variant="primary" size="md">
                CONTACT OM PAWAR &rarr;
              </Button>
            </Link>
          </div>
        </Container>
      </article>

      <StudioFooter />
    </main>
  );
}
