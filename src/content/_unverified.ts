/**
 * UNVERIFIED CONTENT QUARANTINE
 *
 * This file contains strings, metrics, claims, and dates that were present in previous
 * versions of the portfolio but have NOT been explicitly verified by Om Pawar.
 *
 * Per Redesign V2 requirements, these items are STRICTLY EXCLUDED from the live user interface.
 * They are preserved here solely for the user to review, confirm, or discard.
 *
 * VERIFIED FACTS (THE ONLY FACTS ALLOWED ON THE LIVE SITE):
 * - Name: Om Pawar
 * - Email: ompawar2897@gmail.com
 * - GitHub: https://github.com/gary-production-ft
 * - LinkedIn: https://www.linkedin.com/in/om-pawar-b6337b320/
 * - Education: KBTCOE (Bachelor of Technology in Information Technology)
 * - Experience: MERN stack internship at Sumago Infotech
 * - Projects: Smriti Saathi, Roar Extreme, NoteNest
 */

export const unverifiedQuarantine = {
  geography: {
    location: "Mumbai, India",
    coordinates: "19.0760° N // 72.8777° E",
    note: "Unconfirmed exact current operating base and coordinates.",
  },

  establishment: {
    year: "ESTD 2026",
    note: "Studio establishment date not formally verified.",
  },

  percentages: {
    identityFocus: {
      code: "70% FOCUS",
      lift: "15% FOCUS",
      dominate: "15% FOCUS",
    },
    note: "Arbitrary percentage allocations of time/discipline excluded from live UI.",
  },

  telemetryClaims: {
    fps: "60 FPS // PBR CHROME",
    metricSystem: "METRIC_SYSTEM: 60 FPS",
    fcpClaim: "364 ms local First Contentful Paint",
    note: "Static telemetry strings in UI cards removed. Real performance measured via tests.",
  },

  unverifiedProjectMetrics: [
    "[TODO: verified latency, cost, or compliance constraints from user]",
    "[TODO: verified production outcome and measured benchmarks from user]",
    "[TODO: verified post-mortem reflection from user]",
  ],

  unverifiedTimeline: {
    pastEmployerMilestones: [
      "Engineered frontend client architectures and optimized backend database queries.",
      "Collaborated on agile software releases with automated CI/CD and atomic code reviews.",
    ],
    note: "Replaced with verified MERN internship at Sumago Infotech.",
  },

  unverifiedFooters: {
    statusNote: "PHASE 2 FOUNDATION // AWAITING PHASE 3 CONTENT",
    statusPill: "ONLINE // SELECTIVE",
    specMicroLabels: "SPEC //",
    note: "Internal phase tracking and placeholder labels removed from public footer.",
  },
};
