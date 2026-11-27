export interface IdentityFacet {
  key: "CODE" | "LIFT" | "DOMINATE";
  facetName: string;
  weight: string;
  discipline: string;
  ethos: string;
  pillars: {
    label: string;
    description: string;
  }[];
  verificationNote?: string;
}

export const identityData: {
  slogan: string;
  supportingPhrase: string;
  narrative: string;
  facets: IdentityFacet[];
} = {
  slogan: "CODE. LIFT. DOMINATE.",
  supportingPhrase: "Precision in code. Discipline in training. Competition in everything.",
  narrative:
    "Engineering excellence is not merely an intellectual exercise; it is an athletic pursuit of focus, stamina, and strategic control. The same relentless discipline demanded on the gymnastics floor and the high-speed tactical decision-making of competitive gaming inform every system I design and every line of code I ship.",
  facets: [
    {
      key: "CODE",
      facetName: "SOFTWARE & SYSTEMS",
      weight: "70% FOCUS",
      discipline: "Engineering & Digital Architecture",
      ethos: "Designing scalable systems with surgical precision, uncompromising reliability, and clean execution.",
      pillars: [
        { label: "SYSTEMS ARCHITECTURE", description: "Designing for edge cases, high concurrency, and failure resilience." },
        { label: "SURGICAL EXECUTION", description: "Minimal, elegant solutions that solve problems without bloat." },
        { label: "APPLIED AI", description: "Grounded multimodal pipelines with verified evaluation gates." },
      ],
      verificationNote: "Verified core technical competencies and software engineering discipline.",
    },
    {
      key: "LIFT",
      facetName: "GYMNASTICS & PHYSICAL MASTERY",
      weight: "15% FOCUS",
      discipline: "Calisthenics & Body Control",
      ethos: "Defying gravity through progressive overload, unwavering body tension, and daily physical consistency.",
      pillars: [
        { label: "TENSION & CONTROL", description: "Complete physical command under immense mechanical load." },
        { label: "RELENTLESS CONSISTENCY", description: "Showing up daily to build unbreakable physical and mental stamina." },
        { label: "RESILIENCE", description: "Pushing past fatigue; the physical foundation of long engineering focus." },
      ],
      verificationNote: "[TODO: verified training focus, calisthenics achievements, or gymnastics discipline details from user]",
    },
    {
      key: "DOMINATE",
      facetName: "COMPETITIVE GAMING",
      weight: "15% FOCUS",
      discipline: "Tactical Foresight & Reflexes",
      ethos: "Millisecond decision velocity, dynamic adaptation, and strategic domination under high-pressure competitive conditions.",
      pillars: [
        { label: "TACTICAL ANTICIPATION", description: "Predicting adversary moves and system bottlenecks moves ahead." },
        { label: "DECISION VELOCITY", description: "Accurate judgment calls in high-pressure, sub-second environments." },
        { label: "COMPETITIVE FOCUS", description: "Refusing to accept mediocrity; relentless execution to victory." },
      ],
      verificationNote: "[TODO: verified competitive games, titles, ranks, or tournament history from user]",
    },
  ],
};
