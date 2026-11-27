import React from "react";
import { StudioHeader } from "@/components/navigation/StudioHeader";
import { HeroSection } from "@/sections/HeroSection";
import { KingScrollBridge } from "@/components/ui/KingScrollBridge";
import { CapabilitiesSection } from "@/sections/CapabilitiesSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ApproachSection } from "@/sections/ApproachSection";
import { JourneySection } from "@/sections/JourneySection";
import { IdentitySection } from "@/sections/IdentitySection";
import { ContactSection } from "@/sections/ContactSection";
import { StudioFooter } from "@/components/footer/StudioFooter";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-obsidian">
      {/* Studio Fixed Navigation */}
      <StudioHeader />

      {/* 00. Hero Experience (Stage 3D King + Depth Typography + Slogan) */}
      <HeroSection />

      {/* King Callback #2 — Scroll Bridge: atmospheric watermark fading hero → body */}
      <KingScrollBridge />

      {/* 01. Capabilities Section */}
      <CapabilitiesSection />

      {/* 02. Selected Works Archive (Case-Study Entries) */}
      <ProjectsSection />

      {/* 03. Engineering Approach Manifesto (Chess Strategy Callback) */}
      <ApproachSection />

      {/* 04. Professional Journey & Chronology */}
      <JourneySection />

      {/* 05. The Tri-Facet Identity Spread (CODE / LIFT / DOMINATE) */}
      <IdentitySection />

      {/* 06. Transmission & Commission Inquiries */}
      <ContactSection />

      {/* Studio Footer with Closing King Seal */}
      <StudioFooter />
    </main>
  );
}
