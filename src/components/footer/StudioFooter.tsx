import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { Container } from "@/components/ui/Container";

export const StudioFooter: React.FC = () => {
  return (
    <footer className="relative border-t border-white/[0.08] bg-obsidian py-10 text-muted">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Name and Year */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="font-display text-sm font-extrabold uppercase tracking-tight text-white hover:text-chrome transition-colors"
          >
            {siteConfig.name}
          </Link>
          <span className="font-mono text-meta-xs text-silver-dark" aria-hidden="true">&bull;</span>
          <span className="font-mono text-meta-xs text-muted">
            &copy; {new Date().getFullYear()}
          </span>
        </div>

        {/* Links */}
        <nav aria-label="Footer Links" className="flex items-center gap-6 font-mono text-meta-xs">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-silver-light hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/gary-production-ft"
            target="_blank"
            rel="noopener noreferrer"
            className="text-silver-light hover:text-white transition-colors"
          >
            GITHUB
          </a>
          <a
            href="https://www.linkedin.com/in/om-pawar-b6337b320/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-silver-light hover:text-white transition-colors"
          >
            LINKEDIN
          </a>
          <a
            href="mailto:ompawar2897@gmail.com"
            className="text-silver-light hover:text-white transition-colors"
          >
            EMAIL
          </a>
        </nav>
      </Container>
    </footer>
  );
};
