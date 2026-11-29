export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  navigation: {
    label: string;
    href: string;
  }[];
  socials: {
    platform: string;
    label: string;
    href: string;
  }[];
}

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
  badge?: string;
}
