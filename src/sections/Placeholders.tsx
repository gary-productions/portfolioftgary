import React from "react";
import { placeholderSections } from "@/content/placeholders";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { AlertCircle, Lock } from "lucide-react";

export const Placeholders: React.FC = () => {
  return (
    <div className="relative bg-obsidian text-white">
      {placeholderSections.map((sec, idx) => (
        <Section
          key={sec.id}
          id={sec.id}
          hairlineTop
          spacing="compact"
          className="relative group"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-8">
              {/* Header & Meta */}
              <div className="lg:col-span-5 flex flex-col gap-3">
                <Eyebrow index={sec.index} label={sec.subtitle} />
                <Heading as="h2" variant="section" tone="white">
                  {sec.title}
                </Heading>
                <p className="font-sans text-sm text-muted leading-relaxed max-w-md">
                  {sec.description}
                </p>
                <div className="mt-2 inline-flex items-center gap-2 font-mono text-meta-xs text-silver-dark uppercase tracking-widest">
                  <Lock size={12} className="text-silver-metallic" />
                  <span>{sec.phase}</span>
                </div>
              </div>

              {/* Verified Content Requirements Card */}
              <div className="lg:col-span-7 border border-white/[0.08] bg-carbon-subtle/50 p-6 sm:p-8 backdrop-blur-sm transition-all duration-300 group-hover:border-white/[0.18]">
                <div className="flex items-center gap-2 font-mono text-meta-xs uppercase tracking-widest text-silver-light mb-4">
                  <AlertCircle size={14} className="text-silver-metallic" />
                  <span>AWAITING VERIFIED USER INPUT</span>
                </div>
                <p className="font-mono text-xs text-muted mb-4">
                  Per strict verification standards, no external data or synthetic achievements are populated.
                </p>
                <ul className="flex flex-col gap-2.5 font-mono text-xs text-silver-light">
                  {sec.neededData.map((item, reqIdx) => (
                    <li
                      key={reqIdx}
                      className="flex items-start gap-2 bg-obsidian/70 border border-white/[0.04] p-3 text-silver-metallic font-mono"
                    >
                      <span className="text-muted select-none">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </Section>
      ))}
    </div>
  );
};
