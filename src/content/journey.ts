export interface JourneyEntry {
  period: string;
  title: string;
  organization: string;
  location: string;
  type: "EDUCATION" | "ENGINEERING" | "MILESTONE";
  highlights: string[];
  isVerified: boolean;
  verificationNote?: string;
}

export const journeyData: JourneyEntry[] = [
  {
    period: "2024 — PRESENT",
    title: "Full-Stack & Systems Architecture Engineering",
    organization: "Om Pawar Digital Studio",
    location: "Mumbai, India",
    type: "ENGINEERING",
    highlights: [
      "Architecting high-performance modern web platforms with Next.js, TypeScript, and Three.js.",
      "Developing agentic AI pipelines with Gemini models and tool-calling validation frameworks.",
      "Establishing strict monochrome design systems and performance budgets under 500ms FCP.",
    ],
    isVerified: true,
  },
  {
    period: "2022 — 2026",
    title: "Computer Science & Engineering Studies",
    organization: "KBTCOE — Khashaba Dadasaheb Jadhav College of Engineering",
    location: "Nashik, Maharashtra, India",
    type: "EDUCATION",
    highlights: [
      "Bachelor of Engineering — Computer Science and Engineering.",
      "Core curriculum in Algorithms, Data Structures, Operating Systems, and Distributed Computing.",
      "Specialized in full-stack web engineering, software architecture, and artificial intelligence.",
    ],
    isVerified: true,
  },
  {
    period: "2023 — 2024",
    title: "MERN Stack Engineering Intern",
    organization: "Sumago Infotech",
    location: "India",
    type: "MILESTONE",
    highlights: [
      "Built production-grade MERN stack applications — MongoDB, Express, React, and Node.js.",
      "Engineered RESTful API layers and optimised React component architectures for client projects.",
      "Collaborated on agile delivery cycles: sprint planning, code review, and deployment.",
    ],
    isVerified: true,
  },
];
