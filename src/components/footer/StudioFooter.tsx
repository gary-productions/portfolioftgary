import React from "react";
import { siteConfig } from "@/content/site-config";
import { heroContent } from "@/content/hero";
import { Container } from "@/components/ui/Container";

export const StudioFooter: React.FC = () => {
  return (
    <footer className="relative border-t border-white/[0.08] bg-obsidian pt-16 pb-12 text-muted">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          {/* Brand & Slogan */}
          <div className="md:col-span-6 flex flex-col justify-between">
            <div>
              <span className="font-display text-2xl font-bold uppercase tracking-tight text-white">
                {siteConfig.name}
              </span>
              <p className="mt-3 font-mono text-xs text-silver-dark max-w-md uppercase tracking-wider">
                {heroContent.slogan.primary}
              </p>
              <p className="mt-1 font-sans text-xs text-muted max-w-md">
                &ldquo;{heroContent.slogan.supportingPhrase}&rdquo;
              </p>
            </div>
            <div className="mt-8 font-mono text-meta-xs text-muted uppercase tracking-widest">
              <span>{siteConfig.location}</span> {"//"} <span>{heroContent.eyebrow.coordinates}</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-meta-xs uppercase tracking-widest text-silver-light mb-4">
              [ DIRECTORY ]
            </h4>
            <ul className="flex flex-col gap-2.5 font-mono text-xs">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/design-system"
                  className="text-silver-dark hover:text-white transition-colors"
                >
                  STYLEGUIDE / TOKENS
                </a>
              </li>
            </ul>
          </div>

          {/* Channels & Verification Status */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-meta-xs uppercase tracking-widest text-silver-light mb-4">
              [ TRANSMISSION ]
            </h4>
            <ul className="flex flex-col gap-2.5 font-mono text-xs">
              {siteConfig.socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    className="hover:text-white transition-colors"
                  >
                    {social.platform} &rarr;
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-4 border-t border-white/[0.08] font-mono text-[0.625rem] text-muted">
              PHASE 2 FOUNDATION // AWAITING PHASE 3 CONTENT
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/[0.08] pt-8 font-mono text-meta-xs">
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center border border-white/20 bg-carbon text-silver-metallic text-sm font-bold select-none">
              &#9818;
            </span>
            <span>&copy; {siteConfig.established} OM PAWAR. ALL RIGHTS RESERVED.</span>
          </div>
          <span className="mt-2 sm:mt-0 text-silver-dark">
            BUILT WITH PRECISION &bull; MONOCHROME CORE &bull; THREE.JS
          </span>
        </div>
      </Container>
    </footer>
  );
};
