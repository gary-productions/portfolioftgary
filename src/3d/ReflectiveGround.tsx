"use client";

import React from "react";
import { MeshReflectorMaterial } from "@react-three/drei";

export const ReflectiveGround: React.FC = () => {
  return (
    <group position={[0, -0.01, 0]}>
      {/* Reflective Dark Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mirror={0.7}
          mixBlur={1.0}
          mixStrength={3.0}
          roughness={0.2}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#080808"
          metalness={0.9}
        />
      </mesh>
    </group>
  );
};
