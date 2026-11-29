"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { KingScene } from "./KingScene";
import { StaticFallback } from "./StaticFallback";
import { useReducedMotion } from "@/lib/useReducedMotion";

export const Stage3D: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [webGLSupported, setWebGLSupported] = useState<boolean | null>(null);
  const [contextLost, setContextLost] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Check WebGL availability safely & adapt DPR tier
  useEffect(() => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      setDpr([1, 1.25]); // Mobile thermal tier cap
    }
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

  // Clean up context-loss listeners on unmount
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;

    const onLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };

    el.addEventListener("webglcontextlost", onLost);
    el.addEventListener("webglcontextrestored", onRestored);
    return () => {
      el.removeEventListener("webglcontextlost", onLost);
      el.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [isVisible]);

  // WebGL disabled, failed, or context lost -> fallback to high-res static render
  if (webGLSupported === false || contextLost) {
    return <StaticFallback />;
  }

  return (
    <div className="relative h-full w-full select-none">
      <Suspense fallback={<StaticFallback priority={false} />}>
        {isVisible && (
          <Canvas
            shadows
            dpr={dpr} // Dynamic DPR tier: [1, 1.25] mobile, [1, 1.5] desktop
            camera={{
              position: [0, 2.2, 13.2],
              fov: 32,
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
            onCreated={({ gl }) => {
              canvasRef.current = gl.domElement;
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
            <KingScene reducedMotion={reducedMotion} />
          </Canvas>
        )}
      </Suspense>
    </div>
  );
};
