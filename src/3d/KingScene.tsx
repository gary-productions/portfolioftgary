"use client";

import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { KingModel } from "./KingModel";
import { StudioEnvironment } from "./StudioEnvironment";
import { ReflectiveGround } from "./ReflectiveGround";
import { getScrollSnapshot } from "@/lib/scrollStore";

interface KingSceneProps {
  reducedMotion?: boolean;
}

export const KingScene: React.FC<KingSceneProps> = ({ reducedMotion = false }) => {
  const kingGroupRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();

  // Responsive offset: on desktop, place king in the right portion to balance the editorial headlines;
  // on tablet/mobile, center it cleanly with headroom below the fixed header.
  const isDesktop = viewport.width > 7.5;
  const targetXOffset = isDesktop ? 1.4 : 0;
  const targetYOffset = isDesktop ? -0.15 : -0.1;
  const targetScale = isDesktop ? 0.84 : Math.min(viewport.width / 9.2, 0.72);

  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouse.current.targetX = (e.clientX / innerWidth) * 2 - 1;
      mouse.current.targetY = -(e.clientY / innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useFrame((state, delta) => {
    if (!kingGroupRef.current) return;

    if (!reducedMotion) {
      // 1. Direct transient readout from global scroll store (ZERO React re-renders)
      const { globalProgress, scrollVelocity } = getScrollSnapshot();

      // 2. Smooth spring damping for pointer parallax
      mouse.current.x = THREE.MathUtils.lerp(
        mouse.current.x,
        mouse.current.targetX,
        delta * 2.5
      );
      mouse.current.y = THREE.MathUtils.lerp(
        mouse.current.y,
        mouse.current.targetY,
        delta * 2.5
      );

      // 3. Controlled subtle idle oscillation + scroll progress rotation (Phase 1 plumbing proof)
      const time = state.clock.getElapsedTime();
      const idleRotation = Math.sin(time * 0.3) * 0.05;
      const scrollRotation = globalProgress * Math.PI * 1.5;

      kingGroupRef.current.rotation.y = idleRotation + scrollRotation + mouse.current.x * 0.2;
      kingGroupRef.current.rotation.x = -mouse.current.y * 0.1;

      // Subtle dynamic reaction to scroll velocity
      const velocityTilt = Math.min(Math.max(scrollVelocity * 0.001, -0.1), 0.1);
      kingGroupRef.current.rotation.z = -velocityTilt;

      // Vertical position and scale
      kingGroupRef.current.position.x = targetXOffset;
      kingGroupRef.current.position.y = targetYOffset;
      kingGroupRef.current.position.z = 0;
      kingGroupRef.current.scale.set(targetScale, targetScale, targetScale);
    } else {
      // Reduced motion: static dignified frontal pose
      kingGroupRef.current.rotation.set(0, 0, 0);
      kingGroupRef.current.position.set(targetXOffset, targetYOffset, 0);
      kingGroupRef.current.scale.set(targetScale, targetScale, targetScale);
    }
  });

  return (
    <>
      <color attach="background" args={["#080808"]} />

      {/* Lighting & Environment */}
      <StudioEnvironment />

      {/* Reflective Ground Floor */}
      <ReflectiveGround />

      {/* Central Signature King Group */}
      <group ref={kingGroupRef} position={[targetXOffset, 0, 0]}>
        <KingModel />
      </group>
    </>
  );
};
