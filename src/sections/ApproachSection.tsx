import React from "react";
import { engineeringApproachData } from "@/content/approach";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ShieldAlert } from "lucide-react";

export const ApproachSection: React.FC = () => {
  return (
    <Section id="approach" hairlineTop spacing="spacious" className="bg-obsidian">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <Eyebrow index="03" label="ENGINEERING PHILOSOPHY & MANIFESTO" />
            <Heading as="h2" variant="section" tone="white" className="mt-3">
              ENGINEERING APPROACH
            </Heading>
          </div>

          {/* King Callback #3: Strategy Metaphor Card */}
          <div className="border border-white/[0.12] bg-carbon p-4 sm:p-5 flex items-center gap-4 max-w-md">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-white/20 bg-obsidian text-silver-metallic font-mono text-xl font-bold">
              &#9818;
            </div>
            <div>
              <span className="font-mono text-meta-xs uppercase tracking-widest text-silver-light block">
                THE CHESS KING PRINCIPLE
              </span>
              <p className="font-sans text-xs text-muted mt-0.5">
                Strategy precedes syntax. Forethought, edge-case anticipation, and disciplined moves.
              </p>
            </div>
          </div>
        </div>

        {/* Numbered Principles Manifesto */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {engineeringApproachData.map((principle) => (
            <div
              key={principle.number}
              className="group relative border border-white/[0.08] bg-carbon p-8 sm:p-10 transition-all duration-300 hover:border-white/[0.22]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6 font-mono text-meta-xs">
                <span className="font-display text-2xl font-black text-silver-metallic">
                  {principle.number}
                </span>
                <span className="border border-white/[0.1] bg-obsidian px-2.5 py-1 text-silver-dark uppercase tracking-widest">
                  {principle.tag}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white mb-3">
                {principle.title}
              </h3>

              <p className="font-mono text-xs sm:text-sm text-silver-light leading-relaxed mb-4 font-medium">
                &ldquo;{principle.summary}&rdquo;
              </p>

              <p className="font-sans text-xs sm:text-sm text-muted leading-relaxed">
                {principle.elaboration}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
