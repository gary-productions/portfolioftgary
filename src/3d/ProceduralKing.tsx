"use client";

import React, { useMemo, useEffect } from "react";
import * as THREE from "three";

interface ProceduralKingProps {
  material?: THREE.Material;
  segments?: number;
  materialType?: "physical" | "standard" | "basic";
}

export const ProceduralKing: React.FC<ProceduralKingProps> = ({
  material,
  segments = 64,
  materialType = "physical",
}) => {
  // Build hand-tuned LatheGeometry curve matching the reference image profile
  const { latheGeometry, collarGeometry, crossMesh } = useMemo(() => {
    const points: THREE.Vector2[] = [];

    // Base footing (y=0 to y=0.55) - weighted rounded pedestal
    points.push(new THREE.Vector2(0.0, 0.0));
    points.push(new THREE.Vector2(1.15, 0.0));
    points.push(new THREE.Vector2(1.18, 0.06));
    points.push(new THREE.Vector2(1.16, 0.14));
    points.push(new THREE.Vector2(1.08, 0.24));
    points.push(new THREE.Vector2(0.96, 0.34));
    points.push(new THREE.Vector2(0.88, 0.42));

    // Pedestal step & flared bell skirt (y=0.45 to y=0.95)
    points.push(new THREE.Vector2(0.90, 0.46));
    points.push(new THREE.Vector2(0.96, 0.52));
    points.push(new THREE.Vector2(1.02, 0.62));
    points.push(new THREE.Vector2(0.96, 0.72));
    points.push(new THREE.Vector2(0.82, 0.82));
    points.push(new THREE.Vector2(0.68, 0.94));

    // Fluted Column Shaft (tapering upward with architectural grace)
    points.push(new THREE.Vector2(0.58, 1.15));
    points.push(new THREE.Vector2(0.50, 1.45));
    points.push(new THREE.Vector2(0.44, 1.80));
    points.push(new THREE.Vector2(0.40, 2.15));
    points.push(new THREE.Vector2(0.42, 2.40));

    // Neck Collar Rings (stepped tori)
    points.push(new THREE.Vector2(0.54, 2.48));
    points.push(new THREE.Vector2(0.60, 2.54));
    points.push(new THREE.Vector2(0.56, 2.60));
    points.push(new THREE.Vector2(0.50, 2.65));
    points.push(new THREE.Vector2(0.54, 2.72));
    points.push(new THREE.Vector2(0.62, 2.78));
    points.push(new THREE.Vector2(0.54, 2.84));

    // Flared Crown Platform (concave flare upward)
    points.push(new THREE.Vector2(0.48, 2.90));
    points.push(new THREE.Vector2(0.54, 3.08));
    points.push(new THREE.Vector2(0.64, 3.26));
    points.push(new THREE.Vector2(0.76, 3.40));
    points.push(new THREE.Vector2(0.78, 3.48));
    points.push(new THREE.Vector2(0.66, 3.50));
    points.push(new THREE.Vector2(0.50, 3.46));
    points.push(new THREE.Vector2(0.32, 3.48));
    points.push(new THREE.Vector2(0.20, 3.54));
    points.push(new THREE.Vector2(0.0, 3.54));

    // Create LatheGeometry with tier-adapted segments count
    const lathe = new THREE.LatheGeometry(points, Math.max(16, segments));
    lathe.computeVertexNormals();

    // Crisp specular collar ring for edge highlight definition
    const collarTubularSegments = Math.max(16, Math.round(segments * 0.66));
    const collar = new THREE.TorusGeometry(0.59, 0.032, 12, collarTubularSegments);

    // Cross Finial (Patonce architectural cross with flared arms)
    const crossGroup = new THREE.Group();

    const vPost = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.52, 0.10));
    vPost.position.set(0, 3.80, 0);
    crossGroup.add(vPost);

    const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.15, 0.10));
    hBar.position.set(0, 3.86, 0);
    crossGroup.add(hBar);

    const topTip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.12));
    topTip.position.set(0, 4.10, 0);
    crossGroup.add(topTip);

    const leftTip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.12));
    leftTip.position.set(-0.24, 3.86, 0);
    crossGroup.add(leftTip);

    const rightTip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.12));
    rightTip.position.set(0.24, 3.86, 0);
    crossGroup.add(rightTip);

    const bossSegments = Math.max(8, Math.round(segments * 0.25));
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.09, bossSegments, bossSegments));
    boss.position.set(0, 3.86, 0);
    crossGroup.add(boss);

    return {
      latheGeometry: lathe,
      collarGeometry: collar,
      crossMesh: crossGroup,
    };
  }, [segments]);

  // Calibrated Chrome material adapted to tier
  const chromeMaterial = useMemo(() => {
    if (material) return material;
    if (materialType === "physical") {
      return new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#E8EDF2"),
        metalness: 0.98,
        roughness: 0.10,
        clearcoat: 0.98,
        clearcoatRoughness: 0.06,
        reflectivity: 1.0,
        envMapIntensity: 2.4,
      });
    }
    // standard or basic tier: MeshStandardMaterial eliminates clearcoat shader passes
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color("#E8EDF2"),
      metalness: 0.95,
      roughness: 0.12,
      envMapIntensity: 2.0,
    });
  }, [material, materialType]);

  // Explicit GPU memory disposal on unmount
  useEffect(() => {
    return () => {
      latheGeometry.dispose();
      collarGeometry.dispose();
      crossMesh.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          (child as THREE.Mesh).geometry.dispose();
        }
      });
      if (!material) {
        chromeMaterial.dispose();
      }
    };
  }, [latheGeometry, collarGeometry, crossMesh, chromeMaterial, material]);

  return (
    <group position={[0, 0, 0]}>
      {/* Main Lathe Body */}
      <mesh
        geometry={latheGeometry}
        material={chromeMaterial}
        castShadow
        receiveShadow
      />

      {/* Specular Neck Collar Ring */}
      <mesh
        geometry={collarGeometry}
        material={chromeMaterial}
        position={[0, 2.78, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
      />

      {/* Cross Finial */}
      <primitive object={crossMesh}>
        {crossMesh.children.map((child) => {
          (child as THREE.Mesh).material = chromeMaterial;
          child.castShadow = true;
          return null;
        })}
      </primitive>
    </group>
  );
};
