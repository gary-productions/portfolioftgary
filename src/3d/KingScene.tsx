"use client";

import React, { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { KingModel } from "./KingModel";
import { StudioEnvironment, StudioEnvironmentHandle } from "./StudioEnvironment";
import { ReflectiveGround } from "./ReflectiveGround";
import { getScrollSnapshot } from "@/lib/scrollStore";
import { sampleChoreography, InterpolatedChoreography } from "./choreography";

interface KingSceneProps {
  reducedMotion?: boolean;
}

export const KingScene: React.FC<KingSceneProps> = ({ reducedMotion = false }) => {
  const kingGroupRef = useRef<THREE.Group>(null);
  const studioEnvRef = useRef<StudioEnvironmentHandle>(null);
  const { camera, viewport } = useThree();

  const isMobile = viewport.width < 7.5;
  const envResolution = isMobile ? 256 : 512;
  const reflectorResolution = isMobile ? 512 : 1024;

  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Store smoothed continuous choreography state
  const choreo = useRef<InterpolatedChoreography>(sampleChoreography(0, isMobile));
  const velocityDecay = useRef(0);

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

    // 1. Read global scroll snapshot (transient non-React read)
    const { globalProgress, scrollVelocity, activeProject } = getScrollSnapshot();

    // 2. Sample target choreography from data-driven keyframes
    const target = sampleChoreography(globalProgress, isMobile);

    if (!reducedMotion) {
      // 3. Frame-rate independent spring-damping interpolation
      const lerpSpeed = Math.min(1, delta * 3.5);
      const c = choreo.current;

      c.kingPosition[0] = THREE.MathUtils.lerp(c.kingPosition[0], target.kingPosition[0], lerpSpeed);
      c.kingPosition[1] = THREE.MathUtils.lerp(c.kingPosition[1], target.kingPosition[1], lerpSpeed);
      c.kingPosition[2] = THREE.MathUtils.lerp(c.kingPosition[2], target.kingPosition[2], lerpSpeed);

      c.kingRotation[0] = THREE.MathUtils.lerp(c.kingRotation[0], target.kingRotation[0], lerpSpeed);
      c.kingRotation[1] = THREE.MathUtils.lerp(c.kingRotation[1], target.kingRotation[1], lerpSpeed);
      c.kingRotation[2] = THREE.MathUtils.lerp(c.kingRotation[2], target.kingRotation[2], lerpSpeed);

      c.kingScale = THREE.MathUtils.lerp(c.kingScale, target.kingScale, lerpSpeed);

      c.cameraPosition[0] = THREE.MathUtils.lerp(c.cameraPosition[0], target.cameraPosition[0], lerpSpeed);
      c.cameraPosition[1] = THREE.MathUtils.lerp(c.cameraPosition[1], target.cameraPosition[1], lerpSpeed);
      c.cameraPosition[2] = THREE.MathUtils.lerp(c.cameraPosition[2], target.cameraPosition[2], lerpSpeed);

      c.cameraLookAt[0] = THREE.MathUtils.lerp(c.cameraLookAt[0], target.cameraLookAt[0], lerpSpeed);
      c.cameraLookAt[1] = THREE.MathUtils.lerp(c.cameraLookAt[1], target.cameraLookAt[1], lerpSpeed);
      c.cameraLookAt[2] = THREE.MathUtils.lerp(c.cameraLookAt[2], target.cameraLookAt[2], lerpSpeed);

      c.keyLightIntensity = THREE.MathUtils.lerp(c.keyLightIntensity, target.keyLightIntensity, lerpSpeed);
      c.rimLightIntensity = THREE.MathUtils.lerp(c.rimLightIntensity, target.rimLightIntensity, lerpSpeed);
      c.ambientIntensity = THREE.MathUtils.lerp(c.ambientIntensity, target.ambientIntensity, lerpSpeed);
      c.envRotation = THREE.MathUtils.lerp(c.envRotation, target.envRotation, lerpSpeed);

      // 4. Direction-aware scroll velocity impulse + reactive active project impulse
      const targetVelocityImpulse = Math.min(Math.max(scrollVelocity * 0.0005, -0.18), 0.18);
      velocityDecay.current = THREE.MathUtils.lerp(velocityDecay.current, targetVelocityImpulse, delta * 4.0);
      const projectReaction = activeProject !== null ? (activeProject - 1) * 0.14 : 0;

      // 5. Layered pointer parallax
      mouse.current.x = THREE.MathUtils.lerp(mouse.current.x, mouse.current.targetX, delta * 2.8);
      mouse.current.y = THREE.MathUtils.lerp(mouse.current.y, mouse.current.targetY, delta * 2.8);

      // Subtle idle breathing oscillation when stationary
      const time = state.clock.getElapsedTime();
      const idleSway = Math.sin(time * 0.4) * 0.035;

      // 6. Apply transforms to King piece
      kingGroupRef.current.position.set(
        c.kingPosition[0] + mouse.current.x * 0.15,
        c.kingPosition[1] - mouse.current.y * 0.08,
        c.kingPosition[2]
      );

      kingGroupRef.current.rotation.set(
        c.kingRotation[0] - mouse.current.y * 0.08,
        c.kingRotation[1] + velocityDecay.current + projectReaction + idleSway + mouse.current.x * 0.2,
        c.kingRotation[2] - velocityDecay.current * 0.4
      );

      kingGroupRef.current.scale.set(c.kingScale, c.kingScale, c.kingScale);

      // 7. Apply Camera choreography
      camera.position.set(c.cameraPosition[0], c.cameraPosition[1], c.cameraPosition[2]);
      camera.lookAt(c.cameraLookAt[0], c.cameraLookAt[1], c.cameraLookAt[2]);

      const perspCamera = camera as THREE.PerspectiveCamera;
      if (perspCamera.isPerspectiveCamera && Math.abs(perspCamera.fov - target.cameraFov) > 0.1) {
        perspCamera.fov = THREE.MathUtils.lerp(perspCamera.fov, target.cameraFov, lerpSpeed);
        perspCamera.updateProjectionMatrix();
      }

      // 8. Scrub Environment reflections & dynamic lights
      if (studioEnvRef.current) {
        studioEnvRef.current.setLighting(
          target.keyLightPosition,
          c.keyLightIntensity,
          target.rimLightPosition,
          c.rimLightIntensity,
          c.ambientIntensity,
          c.envRotation
        );
      }
    } else {
      // Reduced motion: static dignified positioning per chapter
      kingGroupRef.current.position.set(target.kingPosition[0], target.kingPosition[1], target.kingPosition[2]);
      kingGroupRef.current.rotation.set(target.kingRotation[0], target.kingRotation[1], target.kingRotation[2]);
      kingGroupRef.current.scale.set(target.kingScale, target.kingScale, target.kingScale);

      camera.position.set(target.cameraPosition[0], target.cameraPosition[1], target.cameraPosition[2]);
      camera.lookAt(target.cameraLookAt[0], target.cameraLookAt[1], target.cameraLookAt[2]);

      if (studioEnvRef.current) {
        studioEnvRef.current.setLighting(
          target.keyLightPosition,
          target.keyLightIntensity,
          target.rimLightPosition,
          target.rimLightIntensity,
          target.ambientIntensity,
          target.envRotation
        );
      }
    }
  });

  return (
    <>
      <color attach="background" args={["#080808"]} />

      {/* Dynamic Lighting & Environment Reflections */}
      <StudioEnvironment ref={studioEnvRef} envResolution={envResolution} />

      {/* Reflective Ground Floor with tier resolution */}
      <ReflectiveGround resolution={reflectorResolution} />

      {/* Central Signature King Group */}
      <group ref={kingGroupRef} position={[1.3, -0.15, 0]}>
        <KingModel />
      </group>
    </>
  );
};
