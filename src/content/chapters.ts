export interface ChapterAction {
  label: string;
  href: string;
  external?: boolean;
}

export type CursorMode = "default" | "pointer" | "view" | "drag" | "hold" | "open" | "hidden";

export interface ChapterConfig {
  id: string;
  index: string;
  number: number;
  label: string;
  headline: string;
  supportLine: string;
  action: ChapterAction;
  cursorMode: CursorMode;
  poseKey: "hero" | "work" | "identity" | "contact";
  accentText?: string;
  badge?: string;
}

export const chaptersConfig: ChapterConfig[] = [
  {
    id: "intro",
    index: "01",
    number: 1,
    label: "INTRO",
    headline: "PRECISION IN CODE",
    supportLine: "Full-stack developer building real-time web platforms and MERN systems.",
    action: {
      label: "EXPLORE WORK",
      href: "#work",
    },
    cursorMode: "view",
    poseKey: "hero",
    badge: "FULL-STACK // MERN",
  },
  {
    id: "work",
    index: "02",
    number: 2,
    label: "WORK",
    headline: "SELECTED SYSTEMS ARCHITECTURE",
    supportLine: "Production full-stack platforms, offline-first applications, and reactive web architectures.",
    action: {
      label: "VIEW CASE STUDIES",
      href: "/projects/roar-extreme",
    },
    cursorMode: "view",
    poseKey: "work",
    badge: "VERIFIED ARCHIVES",
  },
  {
    id: "identity",
    index: "03",
    number: 3,
    label: "ETHOS",
    headline: "CODE. LIFT. DOMINATE.",
    supportLine: "Precision in code. Discipline in training. Competition in everything.",
    action: {
      label: "TRANSMIT INQUIRY",
      href: "#contact",
    },
    cursorMode: "hold",
    poseKey: "identity",
    badge: "TRI-FACET DISCIPLINE",
  },
  {
    id: "contact",
    index: "04",
    number: 4,
    label: "CONTACT",
    headline: "COMMISSION INQUIRIES & TRANSMISSION",
    supportLine: "Open to selective full-stack engineering contracts, systems design, and technical partnerships.",
    action: {
      label: "DIRECT TRANSMISSION",
      href: "mailto:ompawar2897@gmail.com",
      external: true,
    },
    cursorMode: "pointer",
    poseKey: "contact",
    badge: "AVAILABLE NOW",
  },
];
