export interface ProjectCaseStudy {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  stack: string[];
  role: string;
  tagline: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const projectsData: ProjectCaseStudy[] = [
  {
    id: "project-portfolio",
    slug: "om-pawar-studio",
    index: "01",
    title: "OM PAWAR PORTFOLIO",
    subtitle: "Interactive 3D WebGL Portfolio",
    category: "INTERACTIVE 3D",
    year: "2026",
    stack: ["Next.js", "React", "Three.js", "TypeScript", "Tailwind CSS"],
    role: "Full-Stack Developer",
    tagline:
      "An interactive monochrome portfolio with real-time 3D WebGL chrome choreography and clean content architecture.",
    githubUrl: "https://github.com/gary-productions/portfolioftgary",
    liveUrl: "/",
  },
  {
    id: "project-roar-extreme",
    slug: "roar-extreme",
    index: "02",
    title: "ROAR EXTREME",
    subtitle: "Full-Stack Business Platform",
    category: "FULL-STACK",
    year: "2025",
    stack: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    role: "Full-Stack Developer",
    tagline:
      "Full-stack business platform with React client, RESTful Express API, and MongoDB persistence.",
  },
  {
    id: "project-notenest",
    slug: "notenest",
    index: "03",
    title: "NOTENEST",
    subtitle: "Full-Stack Notes Application",
    category: "FULL-STACK",
    year: "2025",
    stack: ["React", "Node.js", "Express", "MongoDB", "Multer", "JWT"],
    role: "Full-Stack Developer",
    tagline:
      "Full-stack notes application with JWT authentication, file uploads, and search.",
  },
];
