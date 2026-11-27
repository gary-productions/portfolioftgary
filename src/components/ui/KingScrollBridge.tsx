"use client";

/**
 * King Callback #2 — Scroll Bridge
 * An atmospheric depth element placed between the Hero and Capabilities sections.
 * A large, low-opacity chess king monogram fades from full opacity at top
 * to transparent at the bottom, creating a visual through-line from the
 * hero WebGL experience into the page's body content.
 *
 * Uses CSS only — no JS scroll tracking required (pure visual accent).
 */

import React from "react";

export const KingScrollBridge: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden pointer-events-none select-none"
      style={{ height: "140px", marginBottom: "-40px", zIndex: 1 }}
    >
      {/* Gradient overlay — fades obsidian top to transparent bottom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #080808 0%, transparent 100%)",
          zIndex: 2,
        }}
      />

      {/* King watermark — large SVG chess king symbol */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ zIndex: 1 }}
      >
        <span
          style={{
            fontFamily: "serif",
            fontSize: "clamp(120px, 20vw, 220px)",
            lineHeight: 1,
            color: "transparent",
            WebkitTextStroke: "1px rgba(192,192,192,0.08)",
            userSelect: "none",
            letterSpacing: "-0.05em",
            opacity: 0.6,
          }}
        >
          ♚
        </span>
      </div>

      {/* Hairline at the very bottom to anchor the transition */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "1px",
          background:
            "linear-gradient(to right, transparent, rgba(192,192,192,0.08), transparent)",
        }}
      />
    </div>
  );
};
