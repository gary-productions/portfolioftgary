"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ScrollEngine } from "@/components/scroll/ScrollEngine";
import { MinimalHUD } from "@/components/navigation/MinimalHUD";
import { ChapterIndexOverlay } from "@/components/navigation/ChapterIndexOverlay";
import { IntroGate } from "@/components/navigation/IntroGate";
import { ContextualCursor } from "@/components/ui/ContextualCursor";
import { ChapterIntro } from "@/sections/chapters/ChapterIntro";
import { ChapterWork } from "@/sections/chapters/ChapterWork";
import { ChapterIdentity } from "@/sections/chapters/ChapterIdentity";
import { ChapterContact } from "@/sections/chapters/ChapterContact";
import { StaticFallback } from "@/3d/StaticFallback";

// Persistent 3D Stage — exactly one canvas mounted behind DOM, zero SSR overhead
const Stage3D = dynamic(
  () => import("@/3d/Stage3D").then((mod) => mod.Stage3D),
  {
    ssr: false,
    loading: () => <StaticFallback priority={false} />,
  }
);

// Performance Dev Overlay (Only active when ?perf=true or ?quality= is present)
const PerfOverlay = dynamic(
  () => import("@/components/dev/PerfOverlay").then((mod) => mod.PerfOverlay),
  { ssr: false }
);

export default function HomePage() {
  return (
    <ScrollEngine>
      {/* Dev Perf Overlay */}
      <PerfOverlay />

      {/* 0. Custom Contextual Liquid Cursor (Only for hover:hover & pointer:fine) */}
      <ContextualCursor />

      {/* 1. Intro Gate (One-time session gate with real enter user gesture) */}
      <IntroGate />

      {/* 2. Persistent 3D Stage (Z-0) — Stays fixed behind DOM across all chapters */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 h-full w-full pointer-events-none select-none overflow-hidden"
      >
        <Stage3D />
      </div>

      {/* 3. Directional Legibility Scrims (Ensures WCAG AA text contrast over 3D highlights) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 bg-gradient-to-r from-obsidian/85 via-obsidian/45 to-transparent lg:from-obsidian/70 lg:via-transparent select-none"
      />

      {/* 4. Minimal HUD Navigation & Chapter Progress (Z-40) */}
      <MinimalHUD />

      {/* 5. Chapter Index / Table of Contents Overlay (Z-50) */}
      <ChapterIndexOverlay />

      {/* 6. Chaptered Content Structure (Real DOM sections, native scroll foundation) */}
      <main className="relative z-20 min-h-screen">
        {/* Chapter 01: Introduction & Signature King Presence */}
        <ChapterIntro />

        {/* Chapter 02: Selected Systems Architecture (Verified Projects) */}
        <ChapterWork />

        {/* Chapter 03: The Tri-Facet Identity Ethos (CODE. LIFT. DOMINATE.) */}
        <ChapterIdentity />

        {/* Chapter 04: Commission Inquiries & Direct Transmission */}
        <ChapterContact />
      </main>
    </ScrollEngine>
  );
}
