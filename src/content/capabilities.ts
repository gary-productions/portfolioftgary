export interface CapabilityGroup {
  id: string;
  index: string;
  title: string;
  tagline: string;
  skills: {
    name: string;
    description: string;
    highlight?: boolean;
  }[];
}

export const capabilitiesData: CapabilityGroup[] = [
  {
    id: "fullstack-systems",
    index: "01",
    title: "FULL-STACK & SYSTEMS ARCHITECTURE",
    tagline: "High-throughput services, scalable APIs, and reactive frontend clients.",
    skills: [
      { name: "TypeScript & Modern JavaScript", description: "Strict-mode, type-safe system development across full stack", highlight: true },
      { name: "Next.js & React Architecture", description: "Server Components, App Router, SSR/SSG caching pipelines", highlight: true },
      { name: "Node.js & Backend Services", description: "RESTful architectures, microservices, asynchronous workers" },
      { name: "Relational & Document Databases", description: "PostgreSQL, schema migrations, indexing, and data models" },
      { name: "Tailwind CSS & Design Tokens", description: "Custom architectural design systems and tokenized layouts" },
    ],
  },
  {
    id: "ai-applied",
    index: "02",
    title: "AI ENGINEERING & INTELLIGENCE PIPELINES",
    tagline: "Integrating LLMs, neural models, and real-time generation pipelines into production software.",
    skills: [
      { name: "Gemini API & Google GenAI SDK", description: "Multimodal generation, structured JSON outputs, streaming inference", highlight: true },
      { name: "LLM Agentic Workflows", description: "Autonomous task orchestration, tool calling, and verification loops", highlight: true },
      { name: "RAG & Vector Retrieval", description: "Semantic vector search, embeddings chunking, and grounded context" },
      { name: "Prompt Engineering & Calibrated Evals", description: "Systematic prompt contracts, rubric evals, regression testing" },
    ],
  },
  {
    id: "interactive-3d",
    index: "03",
    title: "INTERACTIVE 3D & GRAPHICS ENGINEERING",
    tagline: "Spatial interfaces, real-time WebGL rendering, and physics-driven interaction.",
    skills: [
      { name: "Three.js & React Three Fiber", description: "PBR materials, custom geometry, scene graph optimization", highlight: true },
      { name: "Shaders & Studio Lighting", description: "MeshPhysicalMaterial, custom GLSL, dynamic studio reflections" },
      { name: "Asset Optimization Pipeline", description: "Draco/Meshopt compression, LOD generation, glTF transforms" },
      { name: "Motion Choreography", description: "GSAP timelines, spring-damped pointer inertia, scroll triggers" },
    ],
  },
  {
    id: "discipline-devops",
    index: "04",
    title: "ENGINEERING DISCIPLINE & RELIABILITY",
    tagline: "Quality gates, surgical modifications, and measurable performance budgets.",
    skills: [
      { name: "Surgical Refactoring & Clean Diffs", description: "Touching only what must change; zero cosmetic churn", highlight: true },
      { name: "Test Backpressure & CI/CD", description: "Automated regression suites, lint validation, containerization" },
      { name: "Web Vitals & Performance Tuning", description: "Sub-500ms FCP targets, bundle analysis, 60fps interaction" },
      { name: "Security & Input Sanitization", description: "Strict validation at trust boundaries, OWASP compliance" },
    ],
  },
];
