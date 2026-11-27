import { HeroContent } from "./types";

export const heroContent: HeroContent = {
  eyebrow: {
    studioLabel: "DIGITAL STUDIO ARCHITECTURE",
    established: "ESTD 2026",
    coordinates: "19.0760° N // 72.8777° E",
  },
  headline: {
    firstName: "OM",
    lastName: "PAWAR",
    studioMark: "DIGITAL STUDIO",
  },
  roles: {
    // Strictly grounded in verified core areas: Software Development, Full-stack, AI & Systems.
    primary: "Full-Stack Software Engineer & Digital Architect",
    subRoles: [
      "Systems Engineering",
      "AI & Digital Products",
      "Interactive 3D Environments",
    ],
    verificationNote: "[TODO: verified role wording and exact specializations from user]",
  },
  slogan: {
    primary: "CODE. LIFT. DOMINATE.",
    supportingPhrase: "Precision in code. Discipline in training. Competition in everything.",
  },
  cta: {
    primaryLabel: "EXPLORE ARCHIVE",
    primaryHref: "#projects",
    secondaryLabel: "COMMISSION INQUIRY",
    secondaryHref: "#contact",
  },
  metadata: [
    { label: "METRIC_SYSTEM", value: "60 FPS // PBR CHROME" },
    { label: "FOCUS_AXIS", value: "FULL-STACK // AI // THREE.JS" },
    { label: "TACTICAL_DISCIPLINE", value: "GYMNASTICS // GAMING" },
  ],
};
