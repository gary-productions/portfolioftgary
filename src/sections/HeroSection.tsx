"use client";

import React from "react";
import dynamic from "next/dynamic";
import { heroContent } from "@/content/hero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { ArrowDown, Terminal } from "lucide-react";
import { StaticFallback } from "@/3d/StaticFallback";

// Lazy-load 3D stage with zero server-side rendering overhead
const Stage3D = dynamic(
  () => import("@/3d/Stage3D").then((mod) => mod.Stage3D),
  {
    ssr: false,
    loading: () => <StaticFallback priority={false} />,
  }
);

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      aria-label="Om Pawar Digital Studio Hero"
      className="relative min-h-[100svh] w-full overflow-hidden bg-obsidian flex flex-col justify-between pt-24 pb-8 sm:pt-28 sm:pb-12"
    >
      {/* 1. Deep Background Layer: Architectural Depth Typography (Z-10) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center select-none overflow-hidden"
      >
        <span className="font-display text-[15vw] font-black uppercase tracking-tighter text-white/[0.03] leading-none transform -translate-y-12">
          OM PAWAR
        </span>
      </div>

      {/* 2. Interactive 3D Stage: Polished Chrome Chess King (Z-20) */}
      <div className="absolute inset-0 z-20 h-full w-full">
        <Stage3D />
      </div>

      {/* Subtle Legibility Scrim over 3D highlights on narrow viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[25] bg-gradient-to-r from-obsidian/80 via-obsidian/45 to-transparent lg:from-obsidian/65 lg:via-transparent"
      />

      {/* 3. Foreground Studio UI & Editorial Content (Z-30) */}
      <div className="pointer-events-none relative z-30 mx-auto flex h-full w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
        {/* Top Eyebrow Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 sm:pt-6">
          <Eyebrow
            index="00"
            label={`${heroContent.eyebrow.studioLabel} // ${heroContent.eyebrow.established}`}
          />
          <div className="hidden sm:flex items-center gap-3 font-mono text-meta-xs text-muted uppercase tracking-widest">
            <span className="h-1 w-1 rounded-full bg-silver-metallic" />
            <span>{heroContent.eyebrow.coordinates}</span>
          </div>
        </div>

        {/* Center Editorial Title & Role (Layered with King) */}
        <div className="my-auto py-12 md:py-16">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter text-white">
              <span className="block text-white">{heroContent.headline.firstName}</span>
              <span className="block text-chrome">{heroContent.headline.lastName}</span>
            </h1>

            {/* Verified Role Line */}
            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm text-silver-light">
              <span className="inline-flex items-center gap-1.5 border border-white/10 bg-carbon-subtle/80 px-2.5 py-1 text-meta-xs text-silver-metallic uppercase">
                <Terminal size={12} />
                <span>ROLE</span>
              </span>
              <span className="tracking-wide">{heroContent.roles.primary}</span>
            </div>

            {/* Sub-Roles Pill Matrix */}
            <div className="mt-3 flex flex-wrap gap-2">
              {heroContent.roles.subRoles.map((role) => (
                <span
                  key={role}
                  className="font-mono text-[0.6875rem] uppercase tracking-wider text-muted border border-white/[0.06] bg-obsidian/60 px-2 py-0.5"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Slogan, CTAs & HUD Metadata Strip */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-t border-white/[0.08] pt-6 sm:pt-8">
          {/* Identity Slogan: CODE. LIFT. DOMINATE. */}
          <div className="md:col-span-5">
            <div className="font-mono text-meta-xs text-muted tracking-widest uppercase mb-1">
              [ PHILOSOPHICAL ANCHOR ]
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
              {heroContent.slogan.primary}
            </h2>
            <p className="mt-1 font-sans text-xs sm:text-sm text-muted max-w-sm">
              &ldquo;{heroContent.slogan.supportingPhrase}&rdquo;
            </p>
          </div>

          {/* Interactive CTAs */}
          <div className="pointer-events-auto md:col-span-4 flex flex-wrap items-center gap-4">
            <a href={heroContent.cta.primaryHref}>
              <Button variant="primary" size="md">
                {heroContent.cta.primaryLabel}
              </Button>
            </a>
            <a href={heroContent.cta.secondaryHref}>
              <Button variant="ghost" size="md">
                {heroContent.cta.secondaryLabel}
              </Button>
            </a>
          </div>

          {/* Scroll Discovery Indicator & Technical HUD */}
          <div className="hidden md:flex md:col-span-3 flex-col items-end gap-2 font-mono text-meta-xs text-muted text-right">
            <div className="flex items-center gap-2 text-silver-light">
              <span className="uppercase tracking-widest">SCROLL DISCOVERY</span>
              <ArrowDown size={14} className="animate-bounce" />
            </div>
            <div className="text-[0.625rem] text-muted">
              THREE.JS // 60 FPS // PBR CHROME
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
