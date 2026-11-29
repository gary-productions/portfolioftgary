import { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  name: "OM PAWAR",
  shortName: "OM PAWAR",
  tagline: "Full-Stack Developer & Systems Architecture",
  location: "India",
  established: "2026",
  status: {
    state: "AVAILABLE",
    label: "AVAILABLE FOR SELECTIVE COMMISSIONS",
    description: "Full-stack engineering, MERN architecture, and interactive web applications.",
  },
  navigation: [
    { label: "WORK", href: "#work" },
    { label: "IDENTITY", href: "#identity" },
    { label: "CONTACT", href: "#contact" },
  ],
  socials: [
    { platform: "GitHub", label: "CODE_REPOSITORY", href: "https://github.com/gary-production-ft" },
    { platform: "LinkedIn", label: "PROFESSIONAL_GRAPH", href: "https://www.linkedin.com/in/om-pawar-b6337b320/" },
    { platform: "Email", label: "DIRECT_TRANSMISSION", href: "mailto:ompawar2897@gmail.com" },
  ],
};
