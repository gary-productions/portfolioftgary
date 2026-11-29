"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useScrollStore } from "@/lib/scrollStore";
import { ArrowRight } from "lucide-react";

export const IntroGate: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [readyToEnter, setReadyToEnter] = useState(false);
  const setIntroActive = useScrollStore((s) => s.setIntroActive);

  const handleEnter = useCallback(() => {
    sessionStorage.setItem("om_pawar_intro_seen", "true");
    setVisible(false);
    setIntroActive(false);
  }, [setIntroActive]);

  useEffect(() => {
    setMounted(true);
    // Check if session has already seen intro
    const hasSeenIntro = sessionStorage.getItem("om_pawar_intro_seen");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (hasSeenIntro || prefersReducedMotion) {
      setVisible(false);
      setIntroActive(false);
      return;
    }

    setVisible(true);
    setIntroActive(true);

    // Fast progress simulator (~1.1s total)
    const startTime = performance.now();
    const duration = 1100;

    const interval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const current = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setReadyToEnter(true);
      }
    }, 20);

    return () => clearInterval(interval);
  }, [setIntroActive]);

  useEffect(() => {
    if (!visible) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleEnter();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, handleEnter]);

  if (!mounted || !visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome Gate"
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-obsidian px-6 py-8 sm:px-12 sm:py-12 transition-opacity duration-700 select-none"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between font-mono text-[0.6875rem] text-muted tracking-widest uppercase">
        <span>OM PAWAR // STUDIO</span>
        <span>EXPERIENCE V2</span>
      </div>

      {/* Center Wordmark & Action */}
      <div className="my-auto max-w-xl">
        <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter text-white uppercase leading-none">
          OM PAWAR
        </h1>
        <p className="mt-3 font-mono text-xs sm:text-sm text-silver-light tracking-wider">
          FULL-STACK DEVELOPER &bull; MERN &bull; SYSTEMS
        </p>

        {/* Progress & Enter Action */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="h-[2px] w-full max-w-xs bg-white/10 overflow-hidden">
            <div
              className="h-full bg-silver-metallic transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handleEnter}
              data-cursor="pointer"
              data-magnetic="true"
              className="group inline-flex items-center gap-3 border border-white/20 bg-white/[0.04] px-6 py-3 font-mono text-xs font-semibold tracking-widest text-white uppercase hover:border-white hover:bg-white hover:text-obsidian transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver"
            >
              <span>{readyToEnter ? "ENTER STUDIO" : "INITIALIZING..."}</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

            <span className="font-mono text-[0.625rem] text-muted tracking-wider hidden sm:inline">
              [ PRESS ENTER ]
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Disclaimer */}
      <div className="font-mono text-[0.625rem] text-muted-dark tracking-widest uppercase">
        PREMIUM MONOCHROME &bull; 60 FPS WEBGL &bull; STRICT CONTENT INTEGRITY
      </div>
    </div>
  );
};
