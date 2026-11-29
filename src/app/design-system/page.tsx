import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { ContextualCursor } from "@/components/ui/ContextualCursor";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck, Eye, Hand, Move, ExternalLink } from "lucide-react";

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
      <ContextualCursor />
      <Container>
        {/* Back navigation */}
        <div className="mb-12">
          <Link
            href="/"
            data-cursor="pointer"
            className="inline-flex items-center gap-2 font-mono text-meta-xs text-muted hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>RETURN TO STUDIO</span>
          </Link>
        </div>

        {/* Title */}
        <div className="mb-16">
          <Eyebrow index="DS-V2" label="DESIGN SYSTEM V2 SPECIFICATION" />
          <Heading as="h1" variant="title" tone="chrome" className="mt-2">
            MONOCHROME &bull; RESTRAINED GLASS &bull; CURSOR MODES
          </Heading>
          <p className="mt-3 font-mono text-xs text-muted max-w-xl">
            Internal token reference for Redesign V2. Includes glassmorphism rules, cursor interaction modes, minimal HUD components, and monochrome palette standards. Excluded from search indexing.
          </p>
        </div>

        {/* 1. Glassmorphism Tokens (V2) */}
        <Section spacing="compact" hairlineTop>
          <Eyebrow label="RESTRAINED GLASS SPECIFICATION" />
          <Heading as="h2" variant="section" className="mt-2 mb-4">
            Glass Surfaces &amp; Fallbacks
          </Heading>
          <p className="font-sans text-xs sm:text-sm text-muted-light mb-8 max-w-2xl">
            Per Redesign V2 rules, glassmorphism is restricted to at most 3 surfaces visible simultaneously: Top Navigation Pill, Chapter Counter HUD, Chapter Caption Panel, and Project Panels.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Primary Glass Surface */}
            <div className="glass-surface p-8 rounded-2xl flex flex-col justify-between border border-white/[0.08]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-silver-metallic">
                    .glass-surface
                  </span>
                  <span className="font-mono text-[0.625rem] border border-white/20 px-2 py-0.5 text-silver-light">
                    BLUR 12PX &bull; FILL 65%
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mb-2">
                  Primary Glass Surface
                </h3>
                <p className="font-mono text-xs text-muted-light leading-relaxed">
                  Used for Top Navigation Pill, Chapter Index dialogs, and primary chapter cards. Includes 1px silver hairline border and top inset highlight.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 font-mono text-[0.6875rem] text-silver-dark">
                WCAG AA CONTRAST RATIO &gt; 7:1 OVER PEAK SPECULAR HIGHLIGHTS
              </div>
            </div>

            {/* Subtle Glass Surface */}
            <div className="glass-surface-subtle p-8 rounded-2xl flex flex-col justify-between border border-white/[0.06]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-silver-metallic">
                    .glass-surface-subtle
                  </span>
                  <span className="font-mono text-[0.625rem] border border-white/20 px-2 py-0.5 text-silver-light">
                    BLUR 8PX &bull; FILL 45%
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white mb-2">
                  Subtle Glass Surface
                </h3>
                <p className="font-mono text-xs text-muted-light leading-relaxed">
                  Used for secondary badges, floating hints, and cursor action pills. Solid fallback automatically engages on non-supporting browsers.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 font-mono text-[0.6875rem] text-silver-dark">
                FALLBACK: SOLID CARBON #171717 ON LOW-POWER TIERS
              </div>
            </div>
          </div>
        </Section>

        {/* 2. Cursor System Modes (V2) */}
        <Section spacing="compact" hairlineTop>
          <Eyebrow label="CONTEXTUAL CURSOR MODES" />
          <Heading as="h2" variant="section" className="mt-2 mb-8">
            Verbs &amp; Interactive Triggers
          </Heading>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div
              data-cursor="view"
              className="glass-surface p-6 rounded-xl flex flex-col items-center justify-center gap-3 text-center border border-white/10 hover:border-white/30 transition-colors"
            >
              <Eye size={20} className="text-silver-metallic" />
              <span className="font-mono text-xs font-bold text-white">data-cursor=&quot;view&quot;</span>
              <span className="font-mono text-[0.625rem] text-muted">Hover for &quot;VIEW&quot; label</span>
            </div>

            <div
              data-cursor="hold"
              className="glass-surface p-6 rounded-xl flex flex-col items-center justify-center gap-3 text-center border border-white/10 hover:border-white/30 transition-colors"
            >
              <Hand size={20} className="text-silver-metallic" />
              <span className="font-mono text-xs font-bold text-white">data-cursor=&quot;hold&quot;</span>
              <span className="font-mono text-[0.625rem] text-muted">Hover for &quot;HOLD&quot; label</span>
            </div>

            <div
              data-cursor="drag"
              className="glass-surface p-6 rounded-xl flex flex-col items-center justify-center gap-3 text-center border border-white/10 hover:border-white/30 transition-colors"
            >
              <Move size={20} className="text-silver-metallic" />
              <span className="font-mono text-xs font-bold text-white">data-cursor=&quot;drag&quot;</span>
              <span className="font-mono text-[0.625rem] text-muted">Hover for &quot;DRAG&quot; label</span>
            </div>

            <div
              data-cursor="open"
              className="glass-surface p-6 rounded-xl flex flex-col items-center justify-center gap-3 text-center border border-white/10 hover:border-white/30 transition-colors"
            >
              <ExternalLink size={20} className="text-silver-metallic" />
              <span className="font-mono text-xs font-bold text-white">data-cursor=&quot;open&quot;</span>
              <span className="font-mono text-[0.625rem] text-muted">Hover for &quot;OPEN&quot; label</span>
            </div>
          </div>

          {/* Magnetic Interaction Demo */}
          <div className="mt-8 border border-white/[0.08] bg-carbon p-6 flex flex-wrap items-center justify-between gap-6">
            <div>
              <span className="font-mono text-xs font-semibold text-white block">
                Magnetic Pull Damping
              </span>
              <span className="font-mono text-[0.6875rem] text-muted">
                Applied to primary actions and navigation links via data-magnetic=&quot;true&quot;
              </span>
            </div>
            <button
              type="button"
              data-cursor="pointer"
              data-magnetic="true"
              className="glass-surface px-6 py-3 rounded-full font-mono text-xs uppercase tracking-widest text-white hover:border-white transition-all duration-200"
            >
              TEST MAGNETIC HOVER
            </button>
          </div>
        </Section>

        {/* 3. Color Palette Tokens */}
        <Section spacing="compact" hairlineTop>
          <Eyebrow label="COLOR PALETTE SPECIFICATION" />
          <Heading as="h2" variant="section" className="mt-2 mb-8">
            Surface &amp; Metallic Tokens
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

        {/* 4. Typography Scale */}
        <Section spacing="compact" hairlineTop>
          <Eyebrow label="TYPOGRAPHIC HIERARCHY" />
          <Heading as="h2" variant="section" className="mt-2 mb-8">
            Font Families &amp; Scales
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
                SELECTED SYSTEMS ARCHITECTURE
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
                VERIFIED FULL-STACK SYSTEMS &bull; THREE.JS PBR CHROME STAGE
              </p>
            </div>
          </div>
        </Section>
      </Container>
    </main>
  );
}
