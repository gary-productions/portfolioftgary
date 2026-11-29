"use client";

import React from "react";
import { MeshReflectorMaterial } from "@react-three/drei";

interface ReflectiveGroundProps {
  resolution?: number;
  roughness?: number;
  mirror?: number;
}

export const ReflectiveGround: React.FC<ReflectiveGroundProps> = ({
  resolution = 1024,
  roughness = 0.18,
  mirror = 0.7,
}) => {
  return (
    <group position={[0, -0.01, 0]}>
      {/* Reflective Dark Obsidian Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={resolution}
          mirror={mirror}
          mixBlur={1.0}
          mixStrength={3.0}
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
};
