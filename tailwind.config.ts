import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/3d/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#080808",
          deep: "#040404",
          soft: "#0D0D0D",
        },
        carbon: {
          DEFAULT: "#171717",
          subtle: "#121212",
          surface: "#1A1A1A",
        },
        graphite: {
          DEFAULT: "#242424",
          light: "#2E2E2E",
          border: "rgba(255, 255, 255, 0.08)",
          "border-hover": "rgba(255, 255, 255, 0.18)",
        },
        silver: {
          DEFAULT: "#C0C0C0",
          metallic: "#C0C0C0",
          light: "#D8D8D8",
          bright: "#EBEBEB",
          dark: "#8F8F8F",
        },
        muted: {
          DEFAULT: "#858585",
          dark: "#5A5A5A",
          light: "#A0A0A0",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        "display-huge": ["clamp(3.5rem, 9vw, 9.5rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-title": ["clamp(2.5rem, 5.5vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.03em" }],
        "section-title": ["clamp(1.75rem, 3.5vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "meta-xs": ["0.6875rem", { lineHeight: "1.3", letterSpacing: "0.14em" }],
        "meta-sm": ["0.8125rem", { lineHeight: "1.4", letterSpacing: "0.08em" }],
      },
      backgroundImage: {
        "silver-gradient": "linear-gradient(135deg, #FFFFFF 0%, #C0C0C0 50%, #858585 100%)",
        "chrome-sheen": "linear-gradient(180deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.03) 100%)",
        "radial-studio": "radial-gradient(circle at 50% 30%, rgba(40,40,40,0.3) 0%, rgba(8,8,8,1) 75%)",
      },
      boxShadow: {
        "hairline-t": "inset 0 1px 0 0 rgba(255, 255, 255, 0.08)",
        "hairline-b": "inset 0 -1px 0 0 rgba(255, 255, 255, 0.08)",
        "silver-glow": "0 0 35px -10px rgba(192, 192, 192, 0.15)",
        "chrome-edge": "0 0 1px 1px rgba(255, 255, 255, 0.12)",
      },
      transitionTimingFunction: {
        "studio-out": "cubic-bezier(0.16, 1, 0.3, 1)",
        "studio-in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2.5s infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
