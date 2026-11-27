import React from "react";
import { identityData } from "@/content/identity";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { AlertCircle, Zap, Shield, Target } from "lucide-react";

export const IdentitySection: React.FC = () => {
  const iconMap = {
    CODE: <Zap size={18} className="text-silver-metallic" />,
    LIFT: <Shield size={18} className="text-silver-metallic" />,
    DOMINATE: <Target size={18} className="text-silver-metallic" />,
  };

  return (
    <Section id="identity" hairlineTop spacing="spacious" className="bg-obsidian">
      <Container>
        {/* Section Header & Slogan Climax */}
        <div className="max-w-4xl mb-16 sm:mb-24">
          <Eyebrow index="05" label="PERSONAL IDENTITY & DISCIPLINE SYSTEM" />
          <h2 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter text-white">
            {identityData.slogan}
          </h2>
          <p className="mt-4 font-mono text-xs sm:text-sm text-silver-metallic tracking-wider uppercase">
            &ldquo;{identityData.supportingPhrase}&rdquo;
          </p>
          <p className="mt-6 font-sans text-base sm:text-lg text-muted leading-relaxed">
            {identityData.narrative}
          </p>
        </div>

        {/* The Tri-Facet Spread (3 Columns) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {identityData.facets.map((facet) => (
            <div
              key={facet.key}
              className="relative border border-white/[0.08] bg-carbon p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 hover:border-white/[0.22] hover:bg-carbon-surface"
            >
              <div>
                {/* Header: Key & Weight */}
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6 font-mono text-meta-xs">
                  <div className="flex items-center gap-2">
                    {iconMap[facet.key]}
                    <span className="font-display text-lg font-bold text-white tracking-wider">
                      {facet.key}
                    </span>
                  </div>
                  <span className="border border-white/[0.1] bg-obsidian px-2 py-0.5 text-silver-metallic font-semibold">
                    {facet.weight}
                  </span>
                </div>

                {/* Subtitle & Discipline */}
                <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white mb-2">
                  {facet.facetName}
                </h3>
                <span className="font-mono text-xs text-silver-dark block mb-4">
                  {facet.discipline}
                </span>

                <p className="font-sans text-xs sm:text-sm text-muted leading-relaxed mb-8">
                  {facet.ethos}
                </p>

                {/* Pillars */}
                <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-6 mb-8">
                  {facet.pillars.map((pillar) => (
                    <div key={pillar.label} className="flex flex-col gap-1">
                      <span className="font-mono text-meta-xs text-silver-light font-semibold uppercase">
                        {pillar.label}
                      </span>
                      <span className="font-sans text-xs text-muted">
                        {pillar.description}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Status Note */}
              <div className="border-t border-white/[0.08] pt-4 font-mono text-[0.625rem] text-muted flex items-start gap-1.5">
                <AlertCircle size={12} className="shrink-0 mt-0.5 text-silver-dark" />
                <span>{facet.verificationNote}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
