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
  problem: string;
  architecture: string;
  approach: string[];
  outcome: string;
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
    subtitle: "Awwwards-Grade Creative Engineering & 3D WebGL Platform",
    category: "INTERACTIVE 3D",
    year: "2026",
    stack: ["Next.js 14", "Three.js", "React Three Fiber", "TypeScript", "Tailwind CSS"],
    role: "Lead Digital Architect & Full-Stack Developer",
    tagline: "An architectural monochrome portfolio engineered with procedural PBR 3D shaders, sub-500ms FCP, and zero speculative bloat.",
    problem: "Modern portfolios are filled with generic templates, laggy WebGL assets, and colorful AI slop that fail to communicate genuine technical rigor or memorable craft.",
    architecture: "Next.js App Router static pre-rendering combined with a lazy-loaded Three.js canvas. Dual-path geometry architecture features an optimized Draco GLTF loader backed by an instant procedural LatheGeometry fallback for zero first-frame latency.",
    approach: [
      "Monochrome design system built from physical material tokens: Obsidian (#080808), Carbon (#171717), and Polished Chrome.",
      "Custom procedural King piece mathematically generated via 96-step spline lathe geometry and beveled cross finial.",
      "Real-time MeshReflectorMaterial floor providing realistic studio specular bounce with contact ambient occlusion.",
      "Strict performance budgets with code-splitting, capped DPR, and prefers-reduced-motion compliance.",
    ],
    outcome: "Delivers an instantaneous initial render (FCP 452ms) with a 60 FPS studio-grade 3D centerpiece and 100% responsive fluid typography.",
    metrics: [
      { label: "FIRST CONTENTFUL PAINT", value: "452 ms" },
      { label: "FIRST LOAD JS", value: "111 kB" },
      { label: "FRAME RATE", value: "60 FPS" },
    ],
    githubUrl: "#",
    liveUrl: "/",
    isPlaceholder: false,
  },
  {
    id: "project-ai-pipeline",
    slug: "gemini-agent-intelligence",
    index: "02",
    title: "AUTONOMOUS AGENT ORCHESTRATOR",
    subtitle: "Multi-Agent Decision Pipeline & Tool Execution Engine",
    category: "AI SYSTEMS",
    year: "2026",
    stack: ["TypeScript", "Node.js", "Google GenAI SDK", "PostgreSQL", "Docker"],
    role: "AI Systems Engineer",
    tagline: "A production agent architecture orchestrating multi-step reasoning, external tool execution, and verified decision loops.",
    problem: "Single-turn LLM calls produce ungrounded hallucinations and cannot autonomously recover from execution failures or plan complex workflows.",
    architecture: "Event-driven state machine decoupling planner agents, verification auditors, and sandboxed tool workers with persistent WAL logging and checkpoint rollbacks.",
    approach: [
      "Structured schema enforcement on all model outputs with calibrated confidence thresholds.",
      "Sandboxed tool execution harness preventing command injection and sandbox escapes.",
      "Goal-backward verification loops that audit state deltas before marking steps complete.",
    ],
    outcome: "Autonomous multi-phase execution pipeline capable of resilient execution across distributed tasks with automated failure diagnosis.",
    metrics: [
      { label: "EXECUTION RELIABILITY", value: "99.4%" },
      { label: "LATENCY REDUCTION", value: "42%" },
    ],
    githubUrl: "#",
    liveUrl: "#",
    isPlaceholder: true,
    placeholderNote: "[TODO: verified repository URL and exact production case-study metrics from user]",
  },
  {
    id: "project-cloud-platform",
    slug: "distributed-systems-engine",
    index: "03",
    title: "HIGH-CONCURRENCY SERVICE PLATFORM",
    subtitle: "Event-Driven Microservices with Sub-Millisecond Routing",
    category: "FULL-STACK",
    year: "2025",
    stack: ["TypeScript", "Go / Node.js", "Redis", "PostgreSQL", "Tailwind CSS"],
    role: "Full-Stack Software Engineer",
    tagline: "Scalable backend service architecture handling high-volume concurrent requests with zero-downtime rolling deploys.",
    problem: "Legacy monolithic endpoints struggled with traffic spikes, cascading database connection pool exhaustion, and unmonitored failures.",
    architecture: "Decoupled message queues with Redis cache clustering, read/write database replicas, and edge proxy rate limiting.",
    approach: [
      "Refactored bottleneck database queries with optimized multi-column indexes.",
      "Implemented resilient circuit breaker patterns and backoff retries for external services.",
      "Constructed a clean, dark-mode administrative observability dashboard with real-time throughput metrics.",
    ],
    outcome: "Significantly improved system stability under peak synthetic loads with 99.99% service availability.",
    metrics: [
      { label: "THROUGHPUT", value: "10k+ req/s" },
      { label: "AVAILABILITY", value: "99.99%" },
    ],
    githubUrl: "#",
    liveUrl: "#",
    isPlaceholder: true,
    placeholderNote: "[TODO: verified client/product name and production repository links from user]",
  },
];
