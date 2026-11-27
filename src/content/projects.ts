export interface ProjectDiagramStep {
  code: string;
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: "FULL-STACK" | "AI SYSTEMS" | "INTERACTIVE 3D" | "SYSTEMS ARCHITECTURE";
  year: string;
  stack: string[];
  role: string;
  tagline: string;
  context: string;
  problem: string;
  constraints: string[];
  architecture: string;
  architectureDecisions: string[];
  tradeOffs: string[];
  implementationHighlights: string[];
  approach: string[];
  outcome: string;
  whatIDoDifferently: string;
  diagramSteps: ProjectDiagramStep[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  liveUrl?: string;
  isPlaceholder: boolean;
  placeholderNote?: string;
}

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "project-monolith-studio",
    slug: "om-pawar-studio",
    index: "01",
    title: "OM PAWAR DIGITAL STUDIO",
    subtitle: "Monochrome Creative Engineering & Real-Time 3D WebGL Platform",
    category: "INTERACTIVE 3D",
    year: "2026",
    stack: ["Next.js 14", "Three.js", "React Three Fiber", "TypeScript", "Tailwind CSS"],
    role: "Lead Digital Architect & Full-Stack Developer",
    tagline:
      "An architectural monochrome portfolio built with procedural PBR chrome geometry, sub-500ms first paint, and strict content separation.",
    context:
      "Built as the flagship studio presence for Om Pawar to communicate full-stack engineering, AI systems capability, and personal discipline without template clutter.",
    problem:
      "Developer portfolios routinely suffer from heavy unoptimized WebGL canvases, generic gradient cards, and blurred personal positioning that fails to establish credibility within 10 seconds.",
    constraints: [
      "Strict monochrome palette (#080808 Obsidian, #171717 Carbon, #C0C0C0 Silver, #FFFFFF White) with zero neon or colorful gradients.",
      "Hero typography and navigation must remain immediately usable before WebGL shaders finish compiling.",
      "Single heavy 3D canvas budget with DPR capped at 1.75 and full static fallback when WebGL is unavailable.",
      "Zero unverified claims: all copy strictly typed in dedicated content modules.",
    ],
    architecture:
      "Next.js 14 App Router static site generation paired with an isolated client-side React Three Fiber stage. A dual-path model loader supports Draco-compressed GLTF assets backed by a 96-step procedural LatheGeometry chrome king.",
    architectureDecisions: [
      "Dual-path 3D loader (GLTF + procedural LatheGeometry fallback) so the hero renders immediately without blocking on external binary assets.",
      "Self-hosted display, sans, and mono typefaces via next/font with swap strategy to eliminate layout shift.",
      "Complete decoupling of presentation components from typed content files under src/content/.",
    ],
    tradeOffs: [
      "Procedural LatheGeometry keeps initial payload small and self-contained at the cost of less micro-surface sculpting than a custom multi-megabyte ZBrush GLB.",
      "MeshReflectorMaterial at 1024 resolution delivers realistic studio floor bounce on desktop while increasing GPU fragment cost on low-power mobile GPUs.",
    ],
    implementationHighlights: [
      "96-step spline LatheGeometry chess king with beveled patonce cross finial and MeshPhysicalMaterial chrome tuning.",
      "Three-point studio Lightformer rig generating crisp vertical specular slats across curved silver surfaces.",
      "WebGL context loss/restore handlers, GPU memory disposal on unmount, and visibility-pause throttling.",
    ],
    approach: [
      "Monochrome design system built from physical material tokens: Obsidian (#080808), Carbon (#171717), and Polished Chrome.",
      "Custom procedural King piece mathematically generated via 96-step spline lathe geometry and beveled cross finial.",
      "Real-time MeshReflectorMaterial floor providing realistic studio specular bounce with contact ambient occlusion.",
      "Strict performance budgets with code-splitting, capped DPR, and prefers-reduced-motion compliance.",
    ],
    outcome:
      "Ships as 12 static routes with 364 ms local First Contentful Paint, 61.6 ms DOMContentLoaded, 0 console errors, and full keyboard/screen-reader landmark support.",
    whatIDoDifferently:
      "Commission a custom Draco-compressed + KTX2 studio-sculpted GLB asset with baked ambient occlusion maps to reduce runtime fragment shader overhead on mobile.",
    diagramSteps: [
      { code: "01", label: "STATIC SHELL", detail: "Next.js SSG HTML + Preloaded Fonts" },
      { code: "02", label: "3D STAGE GATE", detail: "WebGL2 Check + Reduced Motion" },
      { code: "03", label: "DUAL LOADER", detail: "GLB Pipeline / Procedural Lathe" },
      { code: "04", label: "STUDIO RIG", detail: "Lightformers + Reflective Floor" },
    ],
    metrics: [
      { label: "FIRST CONTENTFUL PAINT", value: "364 ms" },
      { label: "HOME FIRST LOAD JS", value: "114 kB" },
      { label: "CONSOLE ERRORS", value: "0" },
    ],
    githubUrl: "#",
    liveUrl: "/",
    isPlaceholder: false,
  },
  {
    id: "project-roar-extreme",
    slug: "roar-extreme",
    index: "02",
    title: "ROAR EXTREME",
    subtitle: "Full-Stack Business Platform with React Frontend & MongoDB Backend",
    category: "FULL-STACK",
    year: "2025",
    stack: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    role: "Full-Stack Developer",
    tagline:
      "A production-deployed full-stack web application serving a real-world business — React client, RESTful API layer, and MongoDB persistence.",
    context:
      "Built to solve a real-world business requirement: a web platform capable of managing operations, surfacing data cleanly, and deploying to production under realistic constraints.",
    problem:
      "Businesses without dedicated engineering teams rely on brittle spreadsheets and disconnected tools. Roar Extreme required a cohesive, deployable platform that non-technical stakeholders could use without training.",
    constraints: [
      "Full production deployment required — no localhost-only prototype.",
      "MongoDB schema design must accommodate evolving business data without destructive migrations.",
      "React client must degrade gracefully on slower connections with appropriate loading states.",
    ],
    architecture:
      "Three-tier architecture: React SPA client consuming an Express REST API, with MongoDB as the persistence layer. Deployment pipeline connects all three tiers into a single cohesive production environment.",
    architectureDecisions: [
      "RESTful API over GraphQL — simpler contract for a focused domain, faster to build and debug.",
      "MongoDB document model chosen for schema flexibility during early product iteration.",
      "React component architecture structured around feature modules rather than atomic granularity to match the team's iteration speed.",
    ],
    tradeOffs: [
      "Document-oriented MongoDB trades strict relational integrity for faster schema evolution — acceptable for this domain.",
      "SPA architecture adds client-side routing complexity but enables a smoother in-app navigation experience.",
    ],
    implementationHighlights: [
      "Full REST API with structured route handlers, middleware validation, and consistent error response contracts.",
      "MongoDB integration with Mongoose schemas, indexed queries, and controlled population depth.",
      "React client with component-level loading, error, and empty states handled explicitly throughout.",
    ],
    approach: [
      "Designed the data model from real business entities before writing any routes.",
      "Built API endpoints with request validation middleware before wiring the React client.",
      "Connected frontend state to API contracts using typed service modules to prevent drift.",
      "Deployed and verified end-to-end in a production environment before marking complete.",
    ],
    outcome:
      "A live, production-deployed full-stack application serving a real business use case — React frontend, Express backend, and MongoDB persistence all operating end-to-end.",
    whatIDoDifferently:
      "Add an integration test suite covering critical API routes from day one, and introduce environment-specific config management earlier to avoid manual environment switching during deployment.",
    diagramSteps: [
      { code: "01", label: "REACT CLIENT", detail: "Component State & API Service Layer" },
      { code: "02", label: "REST API", detail: "Express Routes & Middleware Validation" },
      { code: "03", label: "MONGODB", detail: "Mongoose Schemas & Indexed Queries" },
      { code: "04", label: "PRODUCTION", detail: "Deployed & Verified End-to-End" },
    ],
    metrics: [
      { label: "DEPLOYMENT STATUS", value: "LIVE" },
      { label: "ARCHITECTURE", value: "3-TIER FULL-STACK" },
    ],
    githubUrl: "https://github.com/gary-production-ft",
    isPlaceholder: false,
  },
  {
    id: "project-notenest",
    slug: "notenest",
    index: "03",
    title: "NOTENEST",
    subtitle: "Full-Stack Notes Platform with Authentication, File Uploads & Search",
    category: "FULL-STACK",
    year: "2025",
    stack: ["React", "Node.js", "Express", "MongoDB", "Multer", "JWT"],
    role: "Full-Stack Developer",
    tagline:
      "A full-stack notes application covering the full depth of a production web system: auth, file storage, database integration, and search.",
    context:
      "NoteNest was built to practise and demonstrate the full vertical slice of a modern web application — from secure user sessions through to persistent media storage and queryable note content.",
    problem:
      "Most note-taking tutorials stop at CRUD. NoteNest pushed further: authentication sessions, binary file uploads, structured database storage, and usable search — the concerns that separate demos from real applications.",
    constraints: [
      "Authentication must be stateless and secure — JWT-based with appropriate expiry and refresh strategy.",
      "File uploads must be handled server-side with MIME-type validation and size limits before persisting.",
      "Search must operate on real database indices rather than client-side filtering.",
    ],
    architecture:
      "React SPA authenticated via JWT, calling an Express API that handles file upload middleware (Multer), MongoDB document persistence, and full-text search over note content.",
    architectureDecisions: [
      "JWT authentication over session cookies — stateless, scalable, and simpler to reason about across environments.",
      "Multer middleware on the server for file handling — keeps binary processing server-side, out of the client.",
      "MongoDB text index on note content for search — avoids a separate search service while delivering practical performance for the dataset size.",
    ],
    tradeOffs: [
      "JWT tokens cannot be invalidated server-side without a denylist — acceptable for this application's threat model.",
      "MongoDB text search is sufficient for the current scale but would require Elasticsearch for high-volume production use.",
    ],
    implementationHighlights: [
      "JWT auth middleware protecting all note routes with token decode, expiry check, and user context injection.",
      "Multer server-side file pipeline with MIME validation, size limits, and structured storage path.",
      "MongoDB text index enabling real search queries over note body content.",
      "Full CRUD API for notes with user-scoped data isolation — one user cannot access another's data.",
    ],
    approach: [
      "Designed the user data model and auth flow first, before writing any note-specific routes.",
      "Built and tested the JWT auth middleware in isolation before attaching to protected endpoints.",
      "Integrated Multer file upload pipeline with explicit validation and error handling at the middleware layer.",
      "Added MongoDB text index after verifying basic CRUD worked, then wired the React search UI to the query endpoint.",
    ],
    outcome:
      "A fully functional full-stack notes application with working authentication, file upload and storage, database-backed search, and user-scoped data isolation — all features operating end-to-end.",
    whatIDoDifferently:
      "Implement a refresh-token rotation strategy from the start rather than retrofitting it, and add integration tests covering the auth and file-upload flows before wiring the frontend.",
    diagramSteps: [
      { code: "01", label: "JWT AUTH", detail: "Token Issue, Verify & User Context" },
      { code: "02", label: "FILE PIPELINE", detail: "Multer Validation & Server Storage" },
      { code: "03", label: "MONGODB", detail: "Note Docs + Text Index + User Scope" },
      { code: "04", label: "SEARCH API", detail: "Text Query → Ranked Results" },
    ],
    metrics: [
      { label: "AUTH SYSTEM", value: "JWT STATELESS" },
      { label: "FEATURES", value: "AUTH · FILES · SEARCH" },
    ],
    githubUrl: "https://github.com/gary-production-ft",
    isPlaceholder: false,
  },
];
