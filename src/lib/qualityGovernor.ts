export type QualityTier = "HIGH" | "MEDIUM" | "LOW" | "FALLBACK";

export interface QualityConfig {
  tier: QualityTier;
  dpr: number | [number, number];
  antialias: boolean;
  reflectionMode: "realtime" | "baked-mirror" | "static-gradient" | "none";
  reflectorResolution: number;
  shadows: boolean;
  materialType: "physical" | "standard" | "basic";
  envResolution: number;
  latheSegments: number;
  glassBlur: "high" | "subtle" | "solid";
  cursorMode: "gooey" | "simple" | "none";
  fpsCap: number; // 0 = unconstrained (60+), 30 = throttled
  usePostProcessing: boolean;
}

export const QUALITY_CONFIGS: Record<QualityTier, QualityConfig> = {
  HIGH: {
    tier: "HIGH",
    dpr: [1, 1.5],
    antialias: true,
    reflectionMode: "realtime",
    reflectorResolution: 512,
    shadows: true,
    materialType: "physical",
    envResolution: 256,
    latheSegments: 64,
    glassBlur: "high",
    cursorMode: "gooey",
    fpsCap: 0,
    usePostProcessing: true,
  },
  MEDIUM: {
    tier: "MEDIUM",
    dpr: [1, 1.25],
    antialias: false,
    reflectionMode: "baked-mirror",
    reflectorResolution: 256,
    shadows: false,
    materialType: "standard",
    envResolution: 128,
    latheSegments: 40,
    glassBlur: "subtle",
    cursorMode: "simple",
    fpsCap: 0,
    usePostProcessing: false,
  },
  LOW: {
    tier: "LOW",
    dpr: 1.0,
    antialias: false,
    reflectionMode: "static-gradient",
    reflectorResolution: 0,
    shadows: false,
    materialType: "standard",
    envResolution: 64,
    latheSegments: 24,
    glassBlur: "solid",
    cursorMode: "simple",
    fpsCap: 30,
    usePostProcessing: false,
  },
  FALLBACK: {
    tier: "FALLBACK",
    dpr: 1.0,
    antialias: false,
    reflectionMode: "none",
    reflectorResolution: 0,
    shadows: false,
    materialType: "basic",
    envResolution: 0,
    latheSegments: 0,
    glassBlur: "solid",
    cursorMode: "none",
    fpsCap: 0,
    usePostProcessing: false,
  },
};

/**
 * Detect initial tier based on hardware hints & connection info
 */
export function detectInitialTier(): QualityTier {
  if (typeof window === "undefined") return "MEDIUM";

  // 1. Check URL override: ?quality=high|medium|low|fallback
  const urlParams = new URLSearchParams(window.location.search);
  const override = urlParams.get("quality")?.toUpperCase();
  if (override && override in QUALITY_CONFIGS) {
    return override as QualityTier;
  }

  // 2. Check SessionStorage
  const cached = sessionStorage.getItem("om_pawar_quality_tier");
  if (cached && cached in QUALITY_CONFIGS) {
    return cached as QualityTier;
  }

  // 3. Accessibility / Reduced Motion preference -> FALLBACK or LOW
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return "LOW";

  // 4. Check WebGL availability
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) return "FALLBACK";

    const debugInfo = (gl as WebGLRenderingContext).getExtension("WEBGL_debug_renderer_info");
    const renderer = debugInfo
      ? (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)
      : "";

    // SwiftShader, llvmpipe, software renderers -> LOW or FALLBACK
    if (/swiftshader|llvmpipe|software/i.test(renderer)) {
      return "LOW";
    }
  } catch {
    return "FALLBACK";
  }

  // 5. Hardware concurrency & memory hints
  const cores = navigator.hardwareConcurrency || 4;
  const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 4;
  const isMobile = window.innerWidth < 768;

  // 6. Network Save-Data or slow connection
  const connection = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (connection?.saveData || connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g") {
    return "LOW";
  }

  if (cores <= 2 || memory <= 2) {
    return "LOW";
  }

  if (isMobile) {
    return cores >= 6 && memory >= 6 ? "MEDIUM" : "LOW";
  }

  // Desktop with 8+ cores and >= 8GB RAM -> HIGH
  if (cores >= 8 && memory >= 8) {
    return "HIGH";
  }

  return "MEDIUM";
}

/**
 * Global reactive subscriber for Quality Tier
 */
type QualityListener = (tier: QualityTier, config: QualityConfig) => void;
const listeners = new Set<QualityListener>();
let currentTier: QualityTier = "MEDIUM";

export function getQualityTier(): QualityTier {
  return currentTier;
}

export function getQualityConfig(): QualityConfig {
  return QUALITY_CONFIGS[currentTier];
}

export function setQualityTier(tier: QualityTier) {
  if (currentTier === tier) return;
  currentTier = tier;
  if (typeof window !== "undefined") {
    sessionStorage.setItem("om_pawar_quality_tier", tier);
  }
  const config = QUALITY_CONFIGS[tier];
  listeners.forEach((fn) => fn(tier, config));
}

export function subscribeQuality(listener: QualityListener): () => void {
  listeners.add(listener);
  listener(currentTier, QUALITY_CONFIGS[currentTier]);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * Continuous Adaptive Governor
 * Monitors rolling frame time and downgrades quickly or upgrades slowly with hysteresis
 */
export class AdaptiveGovernor {
  private frameTimes: number[] = [];
  private lastTime = performance.now();
  private consecutiveSlowFrames = 0;
  private consecutiveGoodFrames = 0;
  private isEnabled = true;

  constructor() {
    currentTier = detectInitialTier();
  }

  public recordFrame(now: number) {
    if (!this.isEnabled || currentTier === "FALLBACK") return;

    const delta = now - this.lastTime;
    this.lastTime = now;

    if (delta <= 0 || delta > 500) return;

    this.frameTimes.push(delta);
    if (this.frameTimes.length > 60) {
      this.frameTimes.shift();
    }

    // Check every ~30 frames
    if (this.frameTimes.length >= 30 && this.frameTimes.length % 15 === 0) {
      const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;

      // Budget thresholds
      if (avg > 35) {
        // Struggling below 28 fps -> Step down quickly
        this.consecutiveSlowFrames++;
        this.consecutiveGoodFrames = 0;

        if (this.consecutiveSlowFrames >= 2) {
          if (currentTier === "HIGH") {
            setQualityTier("MEDIUM");
          } else if (currentTier === "MEDIUM") {
            setQualityTier("LOW");
          }
          this.consecutiveSlowFrames = 0;
          this.frameTimes = [];
        }
      } else if (avg < 18) {
        // Smoothly running > 55 fps -> Step up cautiously with high hysteresis
        this.consecutiveGoodFrames++;
        this.consecutiveSlowFrames = 0;

        if (this.consecutiveGoodFrames >= 10) { // requires ~150 consecutive high-fps frames
          if (currentTier === "LOW" && window.innerWidth >= 768) {
            setQualityTier("MEDIUM");
          } else if (currentTier === "MEDIUM" && window.innerWidth >= 1200) {
            setQualityTier("HIGH");
          }
          this.consecutiveGoodFrames = 0;
          this.frameTimes = [];
        }
      }
    }
  }

  public disable() {
    this.isEnabled = false;
  }
}
