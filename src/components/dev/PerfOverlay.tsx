"use client";

import React, { useEffect, useState, useRef } from "react";
import { getQualityTier, setQualityTier, QualityTier } from "@/lib/qualityGovernor";

export const PerfOverlay: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [fps, setFps] = useState(60);
  const [frameTime, setFrameTime] = useState(16.6);
  const [currentTier, setCurrentTier] = useState<QualityTier>("MEDIUM");
  const [webglInfo, setWebglInfo] = useState<{ drawCalls: number; triangles: number } | null>(null);

  const framesRef = useRef(0);
  const lastTimeRef = useRef(performance.now());
  const lastFrameTimeRef = useRef(performance.now());

  useEffect(() => {
    // Only mount if ?perf=true or ?quality= is present in URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has("perf") || urlParams.has("quality")) {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (!visible) return;

    setCurrentTier(getQualityTier());

    let animId: number;

    const loop = (now: number) => {
      framesRef.current++;
      const delta = now - lastFrameTimeRef.current;
      lastFrameTimeRef.current = now;

      if (now - lastTimeRef.current >= 500) {
        const computedFps = Math.round((framesRef.current * 1000) / (now - lastTimeRef.current));
        setFps(computedFps);
        setFrameTime(Number(delta.toFixed(1)));
        framesRef.current = 0;
        lastTimeRef.current = now;
        setCurrentTier(getQualityTier());

        // Read WebGL stats from Canvas if present
        const canvas = document.querySelector("canvas");
        if (canvas && (canvas as unknown as { __r3f?: { root?: { getState: () => { gl: { info: { render: { calls: number; triangles: number } } } } } } }).__r3f?.root) {
          try {
            const renderer = (canvas as unknown as { __r3f: { root: { getState: () => { gl: { info: { render: { calls: number; triangles: number } } } } } } }).__r3f.root.getState().gl;
            if (renderer?.info) {
              setWebglInfo({
                drawCalls: renderer.info.render.calls,
                triangles: renderer.info.render.triangles,
              });
            }
          } catch {}
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 80,
        left: 20,
        zIndex: 99999,
        backgroundColor: "rgba(8, 8, 8, 0.9)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        borderRadius: 8,
        padding: "10px 14px",
        fontFamily: "monospace",
        fontSize: "11px",
        color: "#FFFFFF",
        pointerEvents: "auto",
        backdropFilter: "blur(8px)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.8)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, marginBottom: 6 }}>
        <span style={{ color: "#C0C0C0", fontWeight: "bold" }}>PERF OVERLAY</span>
        <span style={{ color: fps >= 55 ? "#4ADE80" : fps >= 30 ? "#FACC15" : "#F87171" }}>
          {fps} FPS ({frameTime}ms)
        </span>
      </div>

      <div style={{ fontSize: "10px", color: "#858585", marginBottom: 6 }}>
        Tier: <span style={{ color: "#FFFFFF", fontWeight: "bold" }}>{currentTier}</span>
        {webglInfo && (
          <span> | Calls: {webglInfo.drawCalls} | Triangles: {webglInfo.triangles}</span>
        )}
      </div>

      {/* Manual Tier Override Controls */}
      <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
        {(["HIGH", "MEDIUM", "LOW", "FALLBACK"] as QualityTier[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setQualityTier(t);
              setCurrentTier(t);
            }}
            style={{
              padding: "2px 6px",
              fontSize: "9px",
              backgroundColor: currentTier === t ? "#FFFFFF" : "rgba(255,255,255,0.1)",
              color: currentTier === t ? "#080808" : "#C0C0C0",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
};
