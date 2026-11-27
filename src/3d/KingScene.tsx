"use client";

import React, { useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { KingModel } from "./KingModel";
import { StudioEnvironment } from "./StudioEnvironment";
import { ReflectiveGround } from "./ReflectiveGround";

interface KingSceneProps {
  reducedMotion?: boolean;
}

export const KingScene: React.FC<KingSceneProps> = ({ reducedMotion = false }) => {
  const kingGroupRef = useRef<THREE.Group>(null);
  const [scrollY, setScrollY] = useState(0);
  const { viewport } = useThree();

  // Responsive offset: on desktop, place king in the right portion to balance the editorial headlines;
  // on tablet/mobile, center it cleanly with headroom below the fixed header.
  const isDesktop = viewport.width > 7.5;
  const targetXOffset = isDesktop ? 1.5 : 0;
  const targetYOffset = isDesktop ? -0.15 : -0.1;
  const targetScale = isDesktop ? 0.84 : Math.min(viewport.width / 9.2, 0.72);

  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouse.current.targetX = (e.clientX / innerWidth) * 2 - 1;
      mouse.current.targetY = -(e.clientY / innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useFrame((state, delta) => {
    if (!kingGroupRef.current) return;

    if (!reducedMotion) {
      // Smooth spring damping for pointer parallax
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

      // Controlled subtle idle rotation & breathing oscillation
      const time = state.clock.getElapsedTime();
      const idleRotation = Math.sin(time * 0.35) * 0.08;

      // Combine idle with mouse parallax
      kingGroupRef.current.rotation.y = idleRotation + mouse.current.x * 0.25;
      kingGroupRef.current.rotation.x = -mouse.current.y * 0.12;

      // Scroll-linked transition: subtle scale and rotation recede as user leaves hero
      const scrollFactor = Math.min(scrollY / 800, 1);
      kingGroupRef.current.position.y = targetYOffset - scrollFactor * 0.6;
      kingGroupRef.current.position.z = -scrollFactor * 1.8;
      const currentScale = targetScale * (1 - scrollFactor * 0.12);
      kingGroupRef.current.scale.set(currentScale, currentScale, currentScale);
      kingGroupRef.current.position.x = targetXOffset;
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
