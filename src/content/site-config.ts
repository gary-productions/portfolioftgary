import { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  name: "OM PAWAR DIGITAL STUDIO",
  shortName: "OM PAWAR",
  tagline: "Precision Engineering & Systems Architecture",
  location: "Mumbai, India",
  established: "2026",
  status: {
    state: "AVAILABLE",
    label: "AVAILABLE FOR SELECTIVE COMMISSIONS",
    description: "Open to full-stack, AI engineering, and systems development partnerships.",
  },
  navigation: [
    { label: "INDEX", href: "#hero" },
    { label: "CAPABILITIES", href: "#capabilities" },
    { label: "SELECTED WORKS", href: "#projects" },
    { label: "ENGINEERING ETHOS", href: "#approach" },
    { label: "IDENTITY", href: "#identity" },
    { label: "CONTACT", href: "#contact" },
  ],
  socials: [
    { platform: "GitHub", label: "CODE_REPOSITORY", href: "#" },
    { platform: "LinkedIn", label: "PROFESSIONAL_GRAPH", href: "#" },
    { platform: "Email", label: "DIRECT_TRANSMISSION", href: "mailto:contact@ompawar.studio" },
  ],
};
