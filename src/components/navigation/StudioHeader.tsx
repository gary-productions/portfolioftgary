"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import { StatusPill } from "@/components/ui/StatusPill";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export const StudioHeader: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-white/[0.08] bg-obsidian/85 backdrop-blur-md py-4"
            : "bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Logo / Brand Mark */}
          <Link
            href="#hero"
            className="group flex flex-col shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
          >
            <span className="font-display text-sm sm:text-base font-extrabold uppercase tracking-tight text-white group-hover:text-chrome transition-colors">
              {siteConfig.shortName}
            </span>
            <span className="font-mono text-[0.625rem] tracking-widest text-muted group-hover:text-silver-light transition-colors">
              DIGITAL STUDIO
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {siteConfig.navigation.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative whitespace-nowrap font-mono text-meta-xs uppercase tracking-widest text-muted hover:text-white transition-colors py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
              >
                <span className="text-[0.625rem] text-silver-metallic/60 mr-1.5">
                  0{idx + 1}.
                </span>
                <span>{item.label}</span>
                <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Header Action: Status & Mobile Hamburger */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <StatusPill label="ONLINE // SELECTIVE" state="AVAILABLE" />
            </div>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center border border-white/[0.15] bg-white/[0.03] px-4 py-2 font-mono text-meta-xs uppercase tracking-widest text-silver-light hover:border-white hover:bg-white hover:text-obsidian transition-all duration-200"
            >
              COMMISSION
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex h-11 w-11 items-center justify-center border border-white/[0.12] text-white hover:border-white transition-colors"
              aria-label={mobileMenuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col bg-obsidian/95 backdrop-blur-xl pt-24 px-8 pb-12 lg:hidden"
        >
          <div className="mb-8">
            <StatusPill label="AVAILABLE FOR COMMISSIONS" state="AVAILABLE" />
          </div>

          <nav className="flex flex-col gap-6">
            {siteConfig.navigation.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between border-b border-white/[0.08] pb-4 font-display text-xl uppercase tracking-tight text-white hover:text-silver transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-muted">0{idx + 1}</span>
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-8 border-t border-white/[0.08] flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-4 bg-white text-obsidian font-mono text-xs uppercase tracking-widest font-semibold"
            >
              INITIATE COMMISSION
            </a>
            <p className="font-mono text-[0.625rem] text-center text-muted tracking-widest">
              {siteConfig.location} {"//"} {siteConfig.established}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
