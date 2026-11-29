"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { KingScene } from "./KingScene";
import { StaticFallback } from "./StaticFallback";
import { useReducedMotion } from "@/lib/useReducedMotion";
import {
  detectInitialTier,
  subscribeQuality,
  getQualityConfig,
  AdaptiveGovernor,
  type QualityTier,
  type QualityConfig,
} from "@/lib/qualityGovernor";
import { useScrollStore } from "@/lib/scrollStore";

// Singleton governor – created once, shared with KingScene via ref
const governor = typeof window !== "undefined" ? new AdaptiveGovernor() : null;

export const Stage3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Quality-driven render config
  const [qualityConfig, setQualityConfig] = useState<QualityConfig>(getQualityConfig());
  const [tier, setTier] = useState<QualityTier>("MEDIUM");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const invalidateRef = useRef<(() => void) | null>(null);

  // Invalidate canvas from Lenis scroll events (demand render)
  const lenis = useScrollStore((s) => s.lenis);
  useEffect(() => {
    if (!lenis) return;
    const unsubscribe = lenis.on("scroll", () => {
      invalidateRef.current?.();
    });
    return () => { unsubscribe?.(); };
  }, [lenis]);

  // Initialize quality tier from hardware hints, then subscribe to changes
  useEffect(() => {
    const initial = detectInitialTier();
    // Apply html class immediately so CSS overrides work before first paint
    document.documentElement.className = document.documentElement.className
      .replace(/\bquality-\S+/g, "")
      .trim();
    document.documentElement.classList.add(`quality-${initial.toLowerCase()}`);

    const unsubscribe = subscribeQuality((newTier, config) => {
      setTier(newTier);
      setQualityConfig(config);
      // Sync html class so glass CSS overrides apply instantly
      document.documentElement.className = document.documentElement.className
        .replace(/\bquality-\S+/g, "")
        .trim();
      document.documentElement.classList.add(`quality-${newTier.toLowerCase()}`);
    });

    return unsubscribe;
  }, []);

  // Check WebGL availability safely
  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setWebGLSupported(Boolean(gl));
    } catch {
      setWebGLSupported(false);
    }
  }, []);

  // Pause rendering when document is hidden to conserve GPU/battery
  useEffect(() => {
    const handleVisibility = () => setIsVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Context-loss recovery
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const onLost = (e: Event) => { e.preventDefault(); setContextLost(true); };
    const onRestored = () => setContextLost(false);
    el.addEventListener("webglcontextlost", onLost);
    el.addEventListener("webglcontextrestored", onRestored);
    return () => {
      el.removeEventListener("webglcontextlost", onLost);
      el.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [isVisible]);

  if (webGLSupported === false || contextLost) {
    return <StaticFallback />;
  }

  // Derive antialias from tier (cannot change after Canvas mount — using key to remount on tier change
  // only when antialias requirement changes: HIGH uses true, all others false)
  const antialias = qualityConfig.antialias;
  const dpr = qualityConfig.dpr;

  return (
    <div className="relative h-full w-full select-none">
      <Suspense fallback={<StaticFallback priority={false} />}>
        {isVisible && (
          <Canvas
            // B1: demand rendering — only renders when invalidate() is called
            frameloop="demand"
            shadows={qualityConfig.shadows}
            dpr={dpr}
            camera={{
              position: [0, 2.2, 13.2],
              fov: 32,
              near: 0.1,
              far: 100,
            }}
            gl={{
              antialias,
              powerPreference: "high-performance",
              alpha: false,
              stencil: false,
              depth: true,
            }}
            onCreated={({ gl, invalidate }) => {
              canvasRef.current = gl.domElement;
              // Store invalidate so scroll events can trigger renders
              invalidateRef.current = invalidate;

              gl.domElement.addEventListener("webglcontextlost", (e) => {
                e.preventDefault();
                setContextLost(true);
              });
              gl.domElement.addEventListener("webglcontextrestored", () => {
                setContextLost(false);
              });
            }}
            className="h-full w-full"
          >
            <KingScene
              reducedMotion={reducedMotion}
              qualityConfig={qualityConfig}
              governor={governor}
            />
          </Canvas>
        )}
      </Suspense>
    </div>
  );
};
