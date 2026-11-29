"use client";

import React, { useMemo } from "react";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";

interface ReflectiveGroundProps {
  mode?: "realtime" | "baked-mirror" | "static-gradient" | "none";
  resolution?: number;
  roughness?: number;
  mirror?: number;
}

export const ReflectiveGround: React.FC<ReflectiveGroundProps> = ({
  mode = "realtime",
  resolution = 512,
  roughness = 0.18,
  mirror = 0.7,
}) => {
  // Reusable plane geometry
  const planeGeo = useMemo(() => new THREE.PlaneGeometry(50, 50), []);

  if (mode === "none") return null;

  if (mode === "realtime") {
    return (
      <group position={[0, -0.01, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={planeGeo} receiveShadow>
          <MeshReflectorMaterial
            blur={[150, 50]}
            resolution={resolution}
            mirror={mirror}
            mixBlur={1.0}
            mixStrength={2.5}
            roughness={roughness}
            depthScale={1.2}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#080808"
            metalness={0.92}
          />
        </mesh>
      </group>
    );
  }

  // MEDIUM: Polished obsidian with high specular bounce (Zero second-pass render targets)
  if (mode === "baked-mirror") {
    return (
      <group position={[0, -0.01, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={planeGeo}>
          <meshStandardMaterial
            color="#080808"
            roughness={0.08}
            metalness={0.96}
            envMapIntensity={1.2}
          />
        </mesh>
      </group>
    );
  }

  // LOW: Static high-contrast dark glossy floor
  return (
    <group position={[0, -0.01, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={planeGeo}>
        <meshStandardMaterial
          color="#080808"
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </group>
  );
};
