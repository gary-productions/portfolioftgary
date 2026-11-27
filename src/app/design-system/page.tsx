import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { StatusPill } from "@/components/ui/StatusPill";
import { LinkRefined } from "@/components/ui/LinkRefined";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Design System & Tokens // Om Pawar Digital Studio",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DesignSystemPage() {
  const colorTokens = [
    { name: "Obsidian (Base)", hex: "#080808", bg: "bg-[#080808]", border: "border-white/20" },
    { name: "Carbon (Surface)", hex: "#171717", bg: "bg-[#171717]", border: "border-white/10" },
    { name: "Dark Graphite (Divider)", hex: "#242424", bg: "bg-[#242424]", border: "border-white/10" },
    { name: "Muted Gray (Prose)", hex: "#858585", bg: "bg-[#858585]", border: "border-transparent" },
    { name: "Metallic Silver (Accent)", hex: "#C0C0C0", bg: "bg-[#C0C0C0]", border: "border-transparent" },
    { name: "Light Silver (Highlights)", hex: "#D8D8D8", bg: "bg-[#D8D8D8]", border: "border-transparent" },
    { name: "White (Primary Display)", hex: "#FFFFFF", bg: "bg-[#FFFFFF]", border: "border-transparent" },
  ];

  return (
    <main className="min-h-screen bg-obsidian text-white py-16">
      <Container>
        {/* Back navigation */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-meta-xs text-muted hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>RETURN TO STUDIO</span>
          </Link>
        </div>

        {/* Title */}
        <div className="mb-16">
          <Eyebrow index="DS-01" label="DESIGN SYSTEM TOKENS & PRIMITIVES" />
          <Heading as="h1" variant="title" tone="chrome" className="mt-2">
            MONOCHROME TOKENS
          </Heading>
          <p className="mt-3 font-mono text-xs text-muted max-w-xl">
            Internal reference for typography scale, color tokens, and reusable primitives. Excluded from production search indexing.
          </p>
        </div>

        {/* 1. Color Palette Tokens */}
        <Section spacing="compact" hairlineTop>
          <Eyebrow label="COLOR PALETTE SPECIFICATION" />
          <Heading as="h2" variant="section" className="mt-2 mb-8">
            Surface & Metallic Tokens
          </Heading>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
            {colorTokens.map((token) => (
              <div
                key={token.name}
                className="border border-white/[0.08] bg-carbon p-4 flex flex-col gap-3"
              >
                <div
                  className={`h-16 w-full ${token.bg} ${token.border} border`}
                />
                <span className="font-mono text-xs font-semibold text-white">
                  {token.name}
                </span>
                <span className="font-mono text-meta-xs text-silver-dark">
                  {token.hex}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* 2. Typography Scale */}
        <Section spacing="compact" hairlineTop>
          <Eyebrow label="TYPOGRAPHIC HIERARCHY" />
          <Heading as="h2" variant="section" className="mt-2 mb-8">
            Font Families & Scales
          </Heading>
          <div className="flex flex-col gap-8 border border-white/[0.08] bg-carbon p-8">
            <div>
              <span className="font-mono text-meta-xs text-muted">
                DISPLAY HEADLINE // Syne (Bold 800)
              </span>
              <p className="font-display text-4xl sm:text-6xl font-black uppercase text-white mt-1">
                OM PAWAR
              </p>
            </div>
            <Divider />
            <div>
              <span className="font-mono text-meta-xs text-muted">
                SECTION TITLE // Syne (Bold 700)
              </span>
              <p className="font-display text-2xl sm:text-3xl font-bold uppercase text-chrome mt-1">
                SELECTED WORKS ARCHIVE
              </p>
            </div>
            <Divider />
            <div>
              <span className="font-mono text-meta-xs text-muted">
                BODY TEXT // Inter (Regular 400 / Medium 500)
              </span>
              <p className="font-sans text-base text-silver-light mt-1 max-w-2xl">
                The portfolio utilizes a restrained monochrome visual identity emphasizing high-contrast typography, realistic PBR reflections, and surgical engineering craft.
              </p>
            </div>
            <Divider />
            <div>
              <span className="font-mono text-meta-xs text-muted">
                TECHNICAL METADATA // JetBrains Mono (Medium 500)
              </span>
              <p className="font-mono text-xs text-silver-metallic uppercase tracking-widest mt-1">
                ESTD 2026 // 19.0760&deg; N // THREE.JS 60 FPS // DRIVER: PBR CHROME
              </p>
            </div>
          </div>
        </Section>

        {/* 3. Reusable Primitives */}
        <Section spacing="compact" hairlineTop>
          <Eyebrow label="COMPONENT PRIMITIVES" />
          <Heading as="h2" variant="section" className="mt-2 mb-8">
            Buttons, Links, Pills & Dividers
          </Heading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Buttons */}
            <div className="border border-white/[0.08] bg-carbon p-6 flex flex-col gap-4">
              <span className="font-mono text-meta-xs text-muted">BUTTON VARIANTS</span>
              <div className="flex flex-wrap items-center gap-4">
                <Button variant="primary" size="md">
                  PRIMARY BUTTON
                </Button>
                <Button variant="ghost" size="md">
                  GHOST BUTTON
                </Button>
                <Button variant="metallic" size="md">
                  METALLIC BUTTON
                </Button>
              </div>
            </div>

            {/* Status Pills & Indicators */}
            <div className="border border-white/[0.08] bg-carbon p-6 flex flex-col gap-4">
              <span className="font-mono text-meta-xs text-muted">STATUS PILLS</span>
              <div className="flex flex-wrap items-center gap-4">
                <StatusPill label="ONLINE // SELECTIVE" state="AVAILABLE" />
                <StatusPill label="COMMISSION ENGAGED" state="ENGAGED" />
              </div>
            </div>

            {/* Links */}
            <div className="border border-white/[0.08] bg-carbon p-6 flex flex-col gap-4">
              <span className="font-mono text-meta-xs text-muted">REFINED LINKS</span>
              <div className="flex items-center gap-6">
                <LinkRefined href="#test">STUDIO DIRECTORY</LinkRefined>
                <LinkRefined href="https://github.com" external>
                  EXTERNAL REPO &rarr;
                </LinkRefined>
              </div>
            </div>

            {/* Dividers */}
            <div className="border border-white/[0.08] bg-carbon p-6 flex flex-col gap-4">
              <span className="font-mono text-meta-xs text-muted">DIVIDER WITH NOTCH</span>
              <Divider notch label="STUDIO HAIRLINE" className="my-2" />
            </div>
          </div>
        </Section>
      </Container>
    </main>
  );
}
