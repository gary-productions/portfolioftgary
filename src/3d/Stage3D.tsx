"use client";

import React, { useState, useEffect, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { KingScene } from "./KingScene";
import { StaticFallback } from "./StaticFallback";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const Stage3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [isVisible, setIsVisible] = useState(true);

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
    const handleVisibility = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // WebGL disabled or failed -> fallback to high-res static render
  if (webGLSupported === false) {
    return <StaticFallback />;
  }

  return (
    <div className="relative h-full w-full select-none">
      <Suspense fallback={<StaticFallback priority={false} />}>
        {isVisible && (
          <Canvas
            shadows
            dpr={[1, 1.75]} // Cap DPR to 1.75 for peak retina sharpness without fill-rate waste
            camera={{
              position: [0, 1.9, 11.5],
              fov: 32, // Telephoto perspective matching studio reference
              near: 0.1,
              far: 100,
            }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              alpha: false,
              stencil: false,
              depth: true,
            }}
            className="h-full w-full"
          >
            <KingScene reducedMotion={reducedMotion} />
          </Canvas>
        )}
      </Suspense>
    </div>
  );
};
