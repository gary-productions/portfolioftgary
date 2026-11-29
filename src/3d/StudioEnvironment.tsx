"use client";

import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

export interface StudioEnvironmentHandle {
  setLighting: (
    keyPos: [number, number, number],
    keyIntensity: number,
    rimPos: [number, number, number],
    rimIntensity: number,
    ambientIntensity: number,
    envRot: number
  ) => void;
}

interface StudioEnvironmentProps {
  envResolution?: number;
  shadows?: boolean;
}

export const StudioEnvironment = forwardRef<StudioEnvironmentHandle, StudioEnvironmentProps>(
  ({ envResolution = 256, shadows = false }, ref) => {
    const keyLightRef = useRef<THREE.DirectionalLight>(null);
    const rimLightRef = useRef<THREE.DirectionalLight>(null);
    const ambientLightRef = useRef<THREE.AmbientLight>(null);
    const envGroupRef = useRef<THREE.Group>(null);

    useImperativeHandle(ref, () => ({
      setLighting: (keyPos, keyIntensity, rimPos, rimIntensity, ambientIntensity, envRot) => {
        if (keyLightRef.current) {
          keyLightRef.current.position.set(keyPos[0], keyPos[1], keyPos[2]);
          keyLightRef.current.intensity = keyIntensity;
        }
        if (rimLightRef.current) {
          rimLightRef.current.position.set(rimPos[0], rimPos[1], rimPos[2]);
          rimLightRef.current.intensity = rimIntensity;
        }
        if (ambientLightRef.current) {
          ambientLightRef.current.intensity = ambientIntensity;
        }
        if (envGroupRef.current) {
          envGroupRef.current.rotation.y = envRot;
        }
      },
    }));

    return (
      <>
        {/* 1. Dynamic Key Light */}
        <directionalLight
          ref={keyLightRef}
          position={[-4, 7, 5]}
          intensity={3.2}
          color="#FFFFFF"
          castShadow={shadows}
          shadow-mapSize={shadows ? [512, 512] : [1, 1]}
          shadow-bias={-0.0001}
        />

        {/* 2. Dynamic Rim Light (Razor-sharp chrome edge contour) */}
        <directionalLight
          ref={rimLightRef}
          position={[5, 6, -4]}
          intensity={5.5}
          color="#DCE6F2"
        />

        {/* 3. Soft Ambient Fill */}
        <ambientLight ref={ambientLightRef} intensity={0.45} color="#2A2A2A" />

        {/* 4. Scrubbed Environment Reflections via Lightformers — Baked once into PMREM (frames=1) */}
        <group ref={envGroupRef}>
          <Environment resolution={envResolution} frames={1}>
            {/* Overhead studio softbox */}
            <Lightformer
              form="rect"
              intensity={3.5}
              color="#FFFFFF"
              scale={[12, 6, 1]}
              position={[0, 8, 0]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            {/* Vertical silver reflector left */}
            <Lightformer
              form="rect"
              intensity={4.5}
              color="#EAEFF5"
              scale={[3, 10, 1]}
              position={[-7, 2, 2]}
              rotation={[0, Math.PI / 3, 0]}
            />
            {/* Vertical chrome reflector right */}
            <Lightformer
              form="rect"
              intensity={5.0}
              color="#FFFFFF"
              scale={[2.5, 9, 1]}
              position={[7, 3, -1]}
              rotation={[0, -Math.PI / 3, 0]}
            />
            {/* Subtle rim highlight strip behind */}
            <Lightformer
              form="ring"
              intensity={2.8}
              color="#CAD5E2"
              scale={[8, 8, 1]}
              position={[0, 4, -8]}
              rotation={[0, 0, 0]}
            />
          </Environment>
        </group>
      </>
    );
  }
);

StudioEnvironment.displayName = "StudioEnvironment";
