"use client";

import React from "react";
import { Environment, Lightformer } from "@react-three/drei";

export const StudioEnvironment: React.FC = () => {
  return (
    <>
      {/* Three-Point Physical Lighting */}
      {/* 1. Main Key Light (Upper Left Front) */}
      <directionalLight
        position={[-4, 7, 5]}
        intensity={3.2}
        color="#FFFFFF"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* 2. Rim/Back Light (Upper Right Behind) for razor-sharp chrome contouring */}
      <directionalLight
        position={[5, 6, -4]}
        intensity={5.5}
        color="#D8E2EC"
      />

      {/* 3. Soft Ambient & Floor Bounce Fill */}
      <ambientLight intensity={0.4} color="#2A2A2A" />
      <directionalLight
        position={[0, -2, 3]}
        intensity={0.6}
        color="#858585"
      />

      {/* Procedural Studio Reflection HDR Environment via Lightformers */}
      <Environment resolution={512}>
        {/* Overhead Studio Softbox */}
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 8, 0]}
          scale={[10, 10, 1]}
          target={[0, 0, 0]}
        />
        {/* Left Vertical Strip Light */}
        <Lightformer
          form="rect"
          intensity={4}
          position={[-6, 2, 2]}
          scale={[1, 10, 1]}
          target={[0, 2, 0]}
        />
        {/* Right Architectural Slats (Reflecting Shaga style vertical bars) */}
        <Lightformer
          form="rect"
          intensity={3.5}
          position={[6, 3, -1]}
          scale={[0.8, 12, 1]}
          target={[0, 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.5}
          position={[7.5, 3, -2]}
          scale={[0.8, 12, 1]}
          target={[0, 2, 0]}
        />
        {/* Low Horizon Specular Strip */}
        <Lightformer
          form="ring"
          intensity={1.8}
          position={[0, -1, 5]}
          scale={6}
          target={[0, 1, 0]}
        />
      </Environment>
    </>
  );
};
