import React from "react";
import { capabilitiesData } from "@/content/capabilities";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Check } from "lucide-react";

export const CapabilitiesSection: React.FC = () => {
  return (
    <Section id="capabilities" hairlineTop spacing="spacious" className="bg-obsidian">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-24">
          <div className="max-w-2xl">
            <Eyebrow index="01" label="TECHNICAL ARCHITECTURE & CAPABILITIES" />
            <Heading as="h2" variant="section" tone="white" className="mt-3">
              SYSTEMS, AI & CRAFT
            </Heading>
          </div>
          <p className="font-mono text-xs text-muted max-w-sm uppercase tracking-wider">
            Verified engineering capabilities across the full software lifecycle. Zero synthetic skill bars.
          </p>
        </div>

        {/* Grouped Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {capabilitiesData.map((group) => (
            <div
              key={group.id}
              className="group relative border border-white/[0.08] bg-carbon p-8 sm:p-10 transition-all duration-300 hover:border-white/[0.2] hover:bg-carbon-surface"
            >
              {/* Corner Hairline Accent */}
              <div className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-white/20 transition-all duration-300 group-hover:border-white" />

              {/* Group Index & Title */}
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-meta-xs font-semibold text-silver-metallic">
                  [{group.index}]
                </span>
                <span className="h-[1px] w-6 bg-white/20" />
                <span className="font-mono text-meta-xs text-silver-dark uppercase tracking-widest">
                  CORE DOMAIN
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white mb-3">
                {group.title}
              </h3>

              <p className="font-sans text-sm text-muted mb-8 leading-relaxed">
                {group.tagline}
              </p>

              {/* Skills List */}
              <ul className="flex flex-col gap-4 border-t border-white/[0.08] pt-6">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-start gap-3 text-xs sm:text-sm"
                  >
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-none border border-white/20 bg-obsidian text-silver-metallic">
                      <Check size={10} />
                    </span>
                    <div>
                      <span className="font-mono font-medium text-white block">
                        {skill.name}
                      </span>
                      <span className="font-sans text-xs text-muted">
                        {skill.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
