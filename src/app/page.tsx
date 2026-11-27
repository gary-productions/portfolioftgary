import React from "react";
import { StudioHeader } from "@/components/navigation/StudioHeader";
import { HeroSection } from "@/sections/HeroSection";
import { Placeholders } from "@/sections/Placeholders";
import { StudioFooter } from "@/components/footer/StudioFooter";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-obsidian">
      {/* Studio Fixed Navigation */}
      <StudioHeader />

      {/* Hero Experience (Stage 3D King + Layered Typography) */}
      <HeroSection />

      {/* Structured Phase 3 Placeholder Sections */}
      <Placeholders />

      {/* Minimal Footer Shell */}
      <StudioFooter />
    </main>
  );
}
