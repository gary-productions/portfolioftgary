/**
 * UNVERIFIED CONTENT QUARANTINE
 *
 * This file contains strings, metrics, claims, narrative essays, and dates that were present
 * in earlier iterations of the portfolio but have NOT been explicitly confirmed as verified facts by Om Pawar.
 *
 * In accordance with Redesign V2 specifications, these items are STRICTLY EXCLUDED from the live user interface.
 * They are documented here solely for Om Pawar to review, verify, or discard.
 *
 * ============================================================================
 * VERIFIED FACTS (ONLY THESE MAY APPEAR ON THE LIVE SITE):
 * - Name: Om Pawar
 * - Email: ompawar2897@gmail.com
 * - GitHub: https://github.com/gary-production-ft
 * - LinkedIn: https://www.linkedin.com/in/om-pawar-b6337b320/
 * - Education: KBTCOE (engineering)
 * - Experience: MERN stack internship at Sumago Infotech
 * - Projects: Om Pawar Portfolio, Roar Extreme, NoteNest (name, stack, one-line descriptor only)
 * - Role title: "Full-Stack Developer" (MERN)
 * ============================================================================
 */

export const unverifiedQuarantine = {
  // 1. Personal & Geographical Specifics
  geography: {
    location: "Mumbai, India",
    coordinates: "19.0760° N // 72.8777° E",
    note: "Specific city coordinates and location details unconfirmed.",
  },

  establishment: {
    year: "ESTD 2026",
    digitalStudio: "Om Pawar Digital Studio",
    note: "Studio label, 'ESTD 2026', and studio nomenclature removed per role title requirements.",
  },

  educationBranch: {
    degreeClaim: "Bachelor of Technology in Information Technology",
    note: "Verified fact is KBTCOE (engineering). Exact branch and degree details quarantined until confirmed.",
  },

  // 2. Unverified Slogans, Gaming, & Gymnastics Narrative
  gymnasticsAndGamingNarratives: {
    sloganPhrases: [
      "Millisecond decision velocity, dynamic adaptation, and strategic competitive execution.",
      "Calisthenics tension, progressive load control, and stamina for deep engineering focus.",
      "Progressive overload in training.",
    ],
    note: "Excluded weightlifting terms for gymnastics ('progressive overload') and gaming hyperbole. Replaced with clean concept lines.",
  },

  // 3. Unverified Technical Skills & Buzzwords (not demonstrated by the 3 projects)
  unverifiedSkillClaims: [
    "AI / RAG / Autonomous Agents",
    "PostgreSQL",
    "Microservices & Event-Driven Architecture",
    "Automated CI/CD Pipelines",
    "OWASP Top 10 Automated Auditing",
    "Custom GLSL Fragment Shaders",
    "Level-of-Detail (LOD) Geometry Streaming",
    "Digital Architect / Lead Architect",
    "Production-deployed business platform with non-technical stakeholders",
  ],

  // 4. Fake Telemetry & Metric Strings
  fakeTelemetry: [
    "60 FPS // PBR CHROME",
    "Console errors: 0",
    "FCP: 364 ms",
    "sub-500ms first paint",
    "70% FOCUS / 15% FOCUS / 15% FOCUS",
    "METRIC_SYSTEM: 60 FPS",
    "VERIFIED ARCHIVES",
    "STATUS: AVAILABLE FOR COMMISSIONS",
  ],

  // 5. Unverified Project Narrative Essays & Details
  quarantinedProjectNarratives: {
    omPawarPortfolio: {
      metrics: [
        { label: "FIRST CONTENTFUL PAINT", value: "364 ms" },
        { label: "HOME FIRST LOAD JS", value: "114 kB" },
        { label: "CONSOLE ERRORS", value: "0" },
      ],
      tradeOffs: [
        "Procedural LatheGeometry keeps initial payload small at the cost of less micro-surface sculpting than a custom ZBrush GLB.",
        "MeshReflectorMaterial at 1024 resolution delivers realistic studio floor bounce while increasing GPU fragment cost on low-power mobile GPUs.",
      ],
    },
    roarExtreme: {
      claim: "Serving a real-world business platform with non-technical stakeholders without training.",
      unverifiedRepo: "https://github.com/gary-production-ft (generic profile, not project repo)",
      unverifiedLiveUrl: "No live URL confirmed.",
      metrics: [
        { label: "DEPLOYMENT STATUS", value: "LIVE" },
        { label: "ARCHITECTURE", value: "3-TIER FULL-STACK" },
      ],
    },
    notenest: {
      claim: "Production note application covering search indices and binary file pipelines.",
      unverifiedRepo: "https://github.com/gary-production-ft (generic profile, not project repo)",
      unverifiedLiveUrl: "No live URL confirmed.",
      metrics: [
        { label: "AUTH SYSTEM", value: "JWT STATELESS" },
        { label: "FEATURES", value: "AUTH · FILES · SEARCH" },
      ],
    },
  },

  // 6. Quarantined Legacy Manifesto Essays (from approach.ts)
  manifestoEssays: [
    {
      title: "Think Before Coding",
      body: "Before writing a line of code, ask: Does this feature need to exist? Can platform APIs solve it? Is it already solved in the codebase? Writing 200 lines where 40 suffice is architectural debt.",
    },
    {
      title: "Simplicity First",
      body: "Start with the minimal viable implementation. Strip away unnecessary abstractions, speculative generality, and features no one requested. Complexity is not sophistication.",
    },
    {
      title: "Surgical Changes",
      body: "Touch only what is necessary. Every line changed should trace directly to a requirement. Match surrounding style, preserve established patterns, and avoid collateral refactoring.",
    },
    {
      title: "Goal-Backward Verification",
      body: "Build from the outcome back to the code. Define what success looks like in measurable terms before writing implementation code. Test the interface, verify the contract, validate against requirements.",
    },
  ],

  // 7. Quarantined System Flow Schematics
  schematicTextLists: [
    "01 STATIC SHELL -> 02 3D STAGE GATE -> 03 DUAL LOADER -> 04 STUDIO RIG",
    "01 REACT CLIENT -> 02 REST API -> 03 MONGODB -> 04 PRODUCTION",
    "01 JWT AUTH -> 02 FILE PIPELINE -> 03 MONGODB -> 04 SEARCH API",
    "FLUTTER SECURE CLIENT -> LOCAL-FIRST PERSISTENCE -> OFFLINE AI REASONING GATES",
  ],

  // 8. Items Requiring User Input
  requiredFromUser: {
    canonicalDomain: "Please provide production domain (currently using placeholder: https://ompawar.dev)",
    resumePdf: "Place resume.pdf in /public to display the Résumé action",
    projectRepos: "Supply exact GitHub repository URLs for Roar Extreme and NoteNest",
    projectLiveUrls: "Supply verified live URLs for Roar Extreme and NoteNest if deployed",
    projectScreenshots: "Supply real screenshots in /public/assets/projects/ if available",
    customGlbModel: "Supply custom king.glb in /public/assets/models/ if available",
  },
};
