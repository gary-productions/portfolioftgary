import * as THREE from "three";

export interface ChoreographyKeyframe {
  progress: number;
  chapterId: "intro" | "work" | "identity" | "contact";
  // King transform
  kingPosition: [number, number, number];
  kingRotation: [number, number, number];
  kingScale: number;
  // Camera transform
  cameraPosition: [number, number, number];
  cameraLookAt: [number, number, number];
  cameraFov: number;
  // Lighting
  keyLightIntensity: number;
  keyLightPosition: [number, number, number];
  rimLightIntensity: number;
  rimLightPosition: [number, number, number];
  ambientIntensity: number;
  // Environment scrub
  envRotation: number;
  // Floor
  floorRoughness: number;
  floorMirror: number;
}

export const choreographyKeyframes: ChoreographyKeyframe[] = [
  // 01 INTRO (progress 0.0) — King centered, upright, dignified, reflective floor
  {
    progress: 0.0,
    chapterId: "intro",
    kingPosition: [1.3, -0.15, 0.0],
    kingRotation: [0.0, 0.15, 0.0],
    kingScale: 0.84,
    cameraPosition: [0.0, 2.0, 13.0],
    cameraLookAt: [0.3, 1.8, 0.0],
    cameraFov: 32,
    keyLightIntensity: 3.2,
    keyLightPosition: [-4, 7, 5],
    rimLightIntensity: 5.5,
    rimLightPosition: [5, 6, -4],
    ambientIntensity: 0.45,
    envRotation: 0.0,
    floorRoughness: 0.15,
    floorMirror: 0.75,
  },

  // 02 WORK (progress 0.33) — King shifts right, scales slightly, rim light sweeps across chrome
  {
    progress: 0.33,
    chapterId: "work",
    kingPosition: [1.8, -0.25, 0.4],
    kingRotation: [-0.05, 1.1, -0.04],
    kingScale: 0.74,
    cameraPosition: [0.2, 1.8, 11.5],
    cameraLookAt: [0.7, 1.6, 0.0],
    cameraFov: 34,
    keyLightIntensity: 3.8,
    keyLightPosition: [-2, 8, 4],
    rimLightIntensity: 6.8,
    rimLightPosition: [4, 5, -3],
    ambientIntensity: 0.38,
    envRotation: 1.35,
    floorRoughness: 0.18,
    floorMirror: 0.65,
  },

  // 03 IDENTITY (progress 0.66) — King rises vertically (LIFT), camera dollies in to crown close-up
  {
    progress: 0.66,
    chapterId: "identity",
    kingPosition: [0.9, 0.65, 1.6],
    kingRotation: [0.12, -0.45, 0.06],
    kingScale: 0.95,
    cameraPosition: [0.1, 2.7, 8.8],
    cameraLookAt: [0.5, 2.8, 0.5],
    cameraFov: 30,
    keyLightIntensity: 4.2,
    keyLightPosition: [-5, 9, 3],
    rimLightIntensity: 7.8,
    rimLightPosition: [3, 8, -5],
    ambientIntensity: 0.35,
    envRotation: 2.85,
    floorRoughness: 0.22,
    floorMirror: 0.55,
  },

  // 04 CONTACT (progress 1.0) — King settles into calm final stance, reflections softening
  {
    progress: 1.0,
    chapterId: "contact",
    kingPosition: [0.0, -0.15, 0.0],
    kingRotation: [0.0, 0.0, 0.0],
    kingScale: 0.82,
    cameraPosition: [0.0, 2.0, 12.8],
    cameraLookAt: [0.0, 1.8, 0.0],
    cameraFov: 32,
    keyLightIntensity: 2.6,
    keyLightPosition: [-4, 6, 4],
    rimLightIntensity: 4.2,
    rimLightPosition: [4, 5, -4],
    ambientIntensity: 0.5,
    envRotation: 4.2,
    floorRoughness: 0.25,
    floorMirror: 0.55,
  },
];

// Helper: smooth cubic hermite easing
function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

// Interpolate a single scalar
function lerpScalar(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// Interpolate a 3D vector array
function lerpVec3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [
    lerpScalar(a[0], b[0], t),
    lerpScalar(a[1], b[1], t),
    lerpScalar(a[2], b[2], t),
  ];
}

export interface InterpolatedChoreography {
  kingPosition: [number, number, number];
  kingRotation: [number, number, number];
  kingScale: number;
  cameraPosition: [number, number, number];
  cameraLookAt: [number, number, number];
  cameraFov: number;
  keyLightIntensity: number;
  keyLightPosition: [number, number, number];
  rimLightIntensity: number;
  rimLightPosition: [number, number, number];
  ambientIntensity: number;
  envRotation: number;
  floorRoughness: number;
  floorMirror: number;
}

export function sampleChoreography(
  rawProgress: number,
  isMobile: boolean = false
): InterpolatedChoreography {
  const progress = Math.max(0, Math.min(1, rawProgress));
  const frames = choreographyKeyframes;

  // Find keyframe interval
  let i = 0;
  while (i < frames.length - 1 && frames[i + 1].progress < progress) {
    i++;
  }

  const kfA = frames[i];
  const kfB = frames[Math.min(frames.length - 1, i + 1)];

  const span = Math.max(0.0001, kfB.progress - kfA.progress);
  const rawT = (progress - kfA.progress) / span;
  const t = smoothstep(rawT);

  // Compute base interpolated values
  const kingPos = lerpVec3(kfA.kingPosition, kfB.kingPosition, t);
  const kingRot = lerpVec3(kfA.kingRotation, kfB.kingRotation, t);
  const kingScale = lerpScalar(kfA.kingScale, kfB.kingScale, t);

  const camPos = lerpVec3(kfA.cameraPosition, kfB.cameraPosition, t);
  const camLookAt = lerpVec3(kfA.cameraLookAt, kfB.cameraLookAt, t);
  const camFov = lerpScalar(kfA.cameraFov, kfB.cameraFov, t);

  const keyLightIntensity = lerpScalar(kfA.keyLightIntensity, kfB.keyLightIntensity, t);
  const keyLightPosition = lerpVec3(kfA.keyLightPosition, kfB.keyLightPosition, t);

  const rimLightIntensity = lerpScalar(kfA.rimLightIntensity, kfB.rimLightIntensity, t);
  const rimLightPosition = lerpVec3(kfA.rimLightPosition, kfB.rimLightPosition, t);

  const ambientIntensity = lerpScalar(kfA.ambientIntensity, kfB.ambientIntensity, t);
  const envRotation = lerpScalar(kfA.envRotation, kfB.envRotation, t);

  const floorRoughness = lerpScalar(kfA.floorRoughness, kfB.floorRoughness, t);
  const floorMirror = lerpScalar(kfA.floorMirror, kfB.floorMirror, t);

  // On mobile viewports, keep king horizontally centered and adjust camera distance slightly
  if (isMobile) {
    kingPos[0] = kingPos[0] * 0.25; // Narrow horizontal shift
    camPos[2] = camPos[2] * 1.15;   // Slightly pulled back for narrower aspect ratios
  }

  return {
    kingPosition: kingPos,
    kingRotation: kingRot,
    kingScale: isMobile ? kingScale * 0.85 : kingScale,
    cameraPosition: camPos,
    cameraLookAt: camLookAt,
    cameraFov: camFov,
    keyLightIntensity,
    keyLightPosition,
    rimLightIntensity,
    rimLightPosition,
    ambientIntensity,
    envRotation,
    floorRoughness,
    floorMirror,
  };
}
