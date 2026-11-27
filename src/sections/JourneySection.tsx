import React from "react";
import { journeyData } from "@/content/journey";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Calendar, MapPin, CheckCircle, AlertCircle } from "lucide-react";

export const JourneySection: React.FC = () => {
  return (
    <Section id="journey" hairlineTop spacing="spacious" className="bg-obsidian">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div className="max-w-2xl">
            <Eyebrow index="04" label="CHRONOLOGY & TRAJECTORY" />
            <Heading as="h2" variant="section" tone="white" className="mt-3">
              PROFESSIONAL JOURNEY
            </Heading>
          </div>
          <p className="font-mono text-xs text-muted max-w-sm uppercase tracking-wider">
            Verified chronology grounded strictly in documented engineering studies and milestones.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative border-l border-white/[0.1] ml-4 sm:ml-8 pl-6 sm:pl-10 flex flex-col gap-12 sm:gap-16">
          {journeyData.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Marker Dot */}
              <span className="absolute -left-[31px] sm:-left-[47px] top-1.5 h-3.5 w-3.5 border-2 border-white bg-obsidian transition-colors group-hover:bg-white" />

              <div className="border border-white/[0.08] bg-carbon p-6 sm:p-8 transition-all duration-300 hover:border-white/[0.18]">
                {/* Period & Type */}
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-meta-xs text-muted uppercase tracking-widest mb-3">
                  <div className="flex items-center gap-2 text-silver-metallic font-semibold">
                    <Calendar size={13} />
                    <span>{item.period}</span>
                  </div>
                  <span className="border border-white/[0.08] bg-obsidian px-2 py-0.5 text-silver-dark">
                    {item.type}
                  </span>
                </div>

                {/* Role & Org */}
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-white">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 font-mono text-xs text-silver-light mt-1 mb-6">
                  <MapPin size={12} className="text-silver-dark" />
                  <span>{item.organization}</span> &bull; <span>{item.location}</span>
                </div>

                {/* Verification Notice if Placeholder */}
                {!item.isVerified && item.verificationNote && (
                  <div className="mb-6 flex items-start gap-2 border border-white/[0.1] bg-obsidian p-3 font-mono text-xs text-silver-metallic">
                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                    <span>{item.verificationNote}</span>
                  </div>
                )}

                {/* Highlights List */}
                <ul className="flex flex-col gap-2.5 font-sans text-xs sm:text-sm text-muted">
                  {item.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5">
                      <span className="text-silver-metallic mt-1">&bull;</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
};
