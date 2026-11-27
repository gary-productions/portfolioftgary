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
    organization: "[TODO: verified University / College Name]",
    location: "Mumbai, India",
    type: "EDUCATION",
    highlights: [
      "Rigorous core curriculum in Algorithms, Data Structures, Operating Systems, and Distributed Computing.",
      "Specialized in full-stack web engineering, software architecture, and artificial intelligence.",
    ],
    isVerified: false,
    verificationNote: "[TODO: verified degree name, college name, and exact graduation year from user]",
  },
  {
    period: "2023 — 2024",
    title: "Software Engineering & Production Systems",
    organization: "[TODO: verified internship / engineering role]",
    location: "India",
    type: "MILESTONE",
    highlights: [
      "Engineered frontend client architectures and optimized backend database queries.",
      "Collaborated on agile software releases with automated CI/CD and atomic code reviews.",
    ],
    isVerified: false,
    verificationNote: "[TODO: verified past employer/internship name, title, and key contributions from user]",
  },
];
