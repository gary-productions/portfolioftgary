"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useGLTF } from "@react-three/drei";
import { ProceduralKing } from "./ProceduralKing";
import * as THREE from "three";

interface KingModelProps {
  material?: THREE.Material;
  segments?: number;
  materialType?: "physical" | "standard" | "basic";
}

// Inner component that loads GLTF if present
function GLTFKing({ url, material }: { url: string; material?: THREE.Material }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (material) {
          mesh.material = material;
        } else if (mesh.material && (mesh.material as THREE.MeshStandardMaterial).isMeshStandardMaterial) {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          mat.metalness = 0.98;
          mat.roughness = 0.10;
          mat.envMapIntensity = 2.4;
        }
      }
    });
  }, [scene, material]);

  return <primitive object={scene} />;
}

export const KingModel: React.FC<KingModelProps> = ({ material, segments, materialType }) => {
  // By default in Phase 2, we render the procedural king directly.
  // When a user drops 'king.glb' into '/public/assets/models/king.glb',
  // setting hasExternalModel to true activates the GLTF pipeline.
  const hasExternalModel = false;

  if (hasExternalModel) {
    return (
      <Suspense fallback={<ProceduralKing material={material} segments={segments} materialType={materialType} />}>
        <GLTFKing url="/assets/models/king.glb" material={material} />
      </Suspense>
    );
  }

  // Fallback to high-precision procedural king matching king_reference.png
  return <ProceduralKing material={material} segments={segments} materialType={materialType} />;
};
