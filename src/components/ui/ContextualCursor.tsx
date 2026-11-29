"use client";

import React, { useEffect, useRef } from "react";

export const ContextualCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const followerRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const labelTextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    // 1. Guard against touch devices and reduced-motion preferences
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!hasFinePointer || prefersReducedMotion) {
      return;
    }

    // 2. Detect Safari/WebKit for filter optimization
    const isWebKit =
      typeof navigator !== "undefined" &&
      /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

    const dot = dotRef.current;
    const follower = followerRef.current;
    const label = labelRef.current;
    const labelText = labelTextRef.current;

    if (!dot || !follower || !label || !labelText) return;

    let targetX = -100;
    let targetY = -100;
    let dotX = -100;
    let dotY = -100;
    let followerX = -100;
    let followerY = -100;

    let magneticTargetX: number | null = null;
    let magneticTargetY: number | null = null;

    let currentMode: string = "default";
    let isVisible = false;
    let isSleeping = false;
    let animationFrameId: number;

    const render = () => {
      // Magnetic pull calculation if hovering magnetic target
      let activeTargetX = targetX;
      let activeTargetY = targetY;

      if (magneticTargetX !== null && magneticTargetY !== null) {
        activeTargetX = targetX + (magneticTargetX - targetX) * 0.35;
        activeTargetY = targetY + (magneticTargetY - targetY) * 0.35;
      }

      // Smooth lerp
      dotX = activeTargetX;
      dotY = activeTargetY;

      followerX += (activeTargetX - followerX) * 0.18;
      followerY += (activeTargetY - followerY) * 0.18;

      // Direct DOM transforms (zero React re-renders)
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      follower.style.transform = `translate3d(${followerX}px, ${followerY}px, 0)`;
      label.style.transform = `translate3d(${followerX + 16}px, ${followerY + 16}px, 0)`;

      // Idle sleeping check
      const deltaX = Math.abs(activeTargetX - followerX);
      const deltaY = Math.abs(activeTargetY - followerY);

      if (deltaX < 0.05 && deltaY < 0.05 && isVisible) {
        isSleeping = true;
      } else {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const wakeUp = () => {
      if (isSleeping) {
        isSleeping = false;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dot.style.opacity = "1";
        follower.style.opacity = "1";
        // Activate native cursor hiding ONLY after custom cursor has successfully rendered
        document.documentElement.classList.add("custom-cursor-active");
      }

      wakeUp();
    };

    const onMouseLeave = () => {
      isVisible = false;
      dot.style.opacity = "0";
      follower.style.opacity = "0";
      label.style.opacity = "0";
    };

    const onMouseEnter = () => {
      isVisible = true;
      dot.style.opacity = "1";
      follower.style.opacity = "1";
    };

    // Mode detection via event delegation
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest("[data-cursor]") as HTMLElement | null;
      const isInteractive = target.closest("a, button, input, textarea, select");
      const isMagnetic = target.closest("[data-magnetic]") as HTMLElement | null;

      // Handle magnetic pull
      if (isMagnetic) {
        const rect = isMagnetic.getBoundingClientRect();
        magneticTargetX = rect.left + rect.width / 2;
        magneticTargetY = rect.top + rect.height / 2;
      } else {
        magneticTargetX = null;
        magneticTargetY = null;
      }

      // Hidden over inputs or data-cursor="hidden"
      if (
        cursorTarget?.getAttribute("data-cursor") === "hidden" ||
        target.closest("input, textarea, select")
      ) {
        currentMode = "hidden";
        dot.style.opacity = "0";
        follower.style.opacity = "0";
        label.style.opacity = "0";
        return;
      }

      if (cursorTarget) {
        const mode = cursorTarget.getAttribute("data-cursor");
        if (mode && mode !== "default") {
          currentMode = mode;
          dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) scale(0.6)`;
          follower.className =
            "pointer-events-none fixed top-0 left-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-silver-metallic/60 bg-white/10 transition-all duration-300 ease-out";

          if (["view", "hold", "drag", "open"].includes(mode)) {
            labelText.textContent = mode.toUpperCase();
            label.style.opacity = "1";
          } else {
            label.style.opacity = "0";
          }
          return;
        }
      }

      if (isInteractive) {
        currentMode = "pointer";
        follower.className =
          "pointer-events-none fixed top-0 left-0 -ml-4 -mt-4 h-8 w-8 rounded-full border border-white/40 bg-white/[0.08] transition-all duration-200 ease-out";
        label.style.opacity = "0";
        return;
      }

      // Default state
      currentMode = "default";
      follower.className =
        "pointer-events-none fixed top-0 left-0 -ml-2 -mt-2 h-4 w-4 rounded-full border border-silver/40 bg-silver/10 transition-all duration-300 ease-out";
      label.style.opacity = "0";
      dot.style.opacity = isVisible ? "1" : "0";
      follower.style.opacity = isVisible ? "1" : "0";
    };

    // Pause animation when tab is inactive
    const onVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        wakeUp();
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Initial rAF start
    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      {/* SVG gooey filter definition — scoped to cursor only */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id="cursor-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {/* Trailing Fluid Follower */}
      <div
        ref={followerRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 -ml-2 -mt-2 h-4 w-4 rounded-full border border-silver/40 bg-silver/10 opacity-0 z-[9998] transition-opacity duration-300 select-none"
      />

      {/* Central Sharp Metallic Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-white opacity-0 z-[9999] transition-opacity duration-200 select-none mix-blend-difference"
      />

      {/* Contextual Action Glass Pill */}
      <div
        ref={labelRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 opacity-0 z-[9999] transition-opacity duration-200 select-none"
      >
        <div className="glass-surface px-2.5 py-0.5 rounded-full border border-white/20 shadow-lg">
          <span
            ref={labelTextRef}
            className="font-mono text-[0.625rem] tracking-widest text-white font-bold"
          />
        </div>
      </div>
    </div>
  );
};
