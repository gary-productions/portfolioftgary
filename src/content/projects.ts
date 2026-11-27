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
    id: "project-ai-pipeline",
    slug: "gemini-agent-intelligence",
    index: "02",
    title: "AUTONOMOUS AGENT ORCHESTRATOR",
    subtitle: "Multi-Agent Decision Pipeline & Tool Execution Engine",
    category: "AI SYSTEMS",
    year: "2026",
    stack: ["TypeScript", "Node.js", "Google GenAI SDK", "PostgreSQL", "Docker"],
    role: "AI Systems Engineer",
    tagline:
      "Structured architectural blueprint for multi-step LLM reasoning, schema-validated tool execution, and verification gates.",
    context:
      "[TODO: verified project context and deployment environment from user]",
    problem:
      "Single-turn LLM calls produce ungrounded outputs and cannot reliably recover from tool execution failures or verify multi-step state changes.",
    constraints: [
      "[TODO: verified latency, cost, or compliance constraints from user]",
      "All model tool invocations must be schema-validated before touching persistent state.",
    ],
    architecture:
      "Event-driven state machine separating planner, sandboxed tool worker, and verification auditor roles with persistent checkpoint state.",
    architectureDecisions: [
      "Strict JSON schema enforcement at model boundaries to prevent malformed tool payloads.",
      "Goal-backward verification checks before committing step transitions.",
    ],
    tradeOffs: [
      "Explicit verification passes add round-trip latency in exchange for deterministic state integrity.",
    ],
    implementationHighlights: [
      "Typed tool contract registry with bounded retry and failure classification.",
      "Checkpoint state persistence enabling deterministic resume after transient errors.",
    ],
    approach: [
      "Structured schema enforcement on all model outputs with calibrated confidence thresholds.",
      "Sandboxed tool execution harness preventing command injection and unintended side effects.",
      "Goal-backward verification loops that audit state deltas before marking steps complete.",
    ],
    outcome:
      "[TODO: verified production outcome and measured benchmarks from user]",
    whatIDoDifferently:
      "[TODO: verified post-mortem reflection from user]",
    diagramSteps: [
      { code: "01", label: "PLANNER", detail: "Task Graph & Schema Contract" },
      { code: "02", label: "TOOL WORKER", detail: "Sandboxed Execution" },
      { code: "03", label: "AUDITOR", detail: "State Delta Verification" },
      { code: "04", label: "CHECKPOINT", detail: "Durable WAL Commit" },
    ],
    metrics: [
      { label: "VERIFIED METRIC 01", value: "[TODO]" },
      { label: "VERIFIED METRIC 02", value: "[TODO]" },
    ],
    githubUrl: "#",
    liveUrl: "#",
    isPlaceholder: true,
    placeholderNote: "[TODO: verified project name, repository URL, and measured production metrics from user]",
  },
  {
    id: "project-cloud-platform",
    slug: "distributed-systems-engine",
    index: "03",
    title: "HIGH-CONCURRENCY SERVICE PLATFORM",
    subtitle: "Event-Driven Microservices & Observability Architecture",
    category: "FULL-STACK",
    year: "2025",
    stack: ["TypeScript", "Node.js", "Redis", "PostgreSQL", "Tailwind CSS"],
    role: "Full-Stack Software Engineer",
    tagline:
      "Structured architectural blueprint for resilient request routing, cache clustering, and backend observability.",
    context:
      "[TODO: verified client/product context and workload profile from user]",
    problem:
      "Monolithic request paths degrade under burst traffic due to database connection pool saturation and synchronous downstream dependencies.",
    constraints: [
      "[TODO: verified concurrency, SLA, or infrastructure constraints from user]",
      "Zero-downtime schema and service rollouts required.",
    ],
    architecture:
      "Decoupled worker queues paired with Redis cache clustering, read/write database separation, and edge rate limiting.",
    architectureDecisions: [
      "Move non-critical writes onto durable queues to keep p99 API paths bounded.",
      "Enforce circuit breakers with jittered backoff around external I/O boundaries.",
    ],
    tradeOffs: [
      "Eventual consistency on queued side effects traded for predictable synchronous read/write latency.",
    ],
    implementationHighlights: [
      "Multi-column indexing strategy on hot query paths.",
      "Monochrome operational dashboard exposing queue depth and error budgets.",
    ],
    approach: [
      "Refactored bottleneck database queries with targeted multi-column indexes.",
      "Implemented resilient circuit breaker patterns and backoff retries for external services.",
      "Constructed a minimal dark-mode observability interface for throughput and error inspection.",
    ],
    outcome:
      "[TODO: verified stability, throughput, or latency outcome from user]",
    whatIDoDifferently:
      "[TODO: verified architectural retrospective from user]",
    diagramSteps: [
      { code: "01", label: "EDGE GATE", detail: "Rate Limit & Validation" },
      { code: "02", label: "CACHE LAYER", detail: "Redis Hot-Path Read" },
      { code: "03", label: "QUEUE", detail: "Async Worker Dispatch" },
      { code: "04", label: "POSTGRES", detail: "Indexed Primary / Replica" },
    ],
    metrics: [
      { label: "VERIFIED METRIC 01", value: "[TODO]" },
      { label: "VERIFIED METRIC 02", value: "[TODO]" },
    ],
    githubUrl: "#",
    liveUrl: "#",
    isPlaceholder: true,
    placeholderNote: "[TODO: verified product name, repository URL, and measured production metrics from user]",
  },
];
