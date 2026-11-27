export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  location: string;
  established: string;
  status: {
    state: "AVAILABLE" | "ENGAGED" | "SELECTIVE";
    label: string;
    description: string;
  };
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

export interface HeroContent {
  eyebrow: {
    studioLabel: string;
    established: string;
    coordinates: string;
  };
  headline: {
    firstName: string;
    lastName: string;
    studioMark: string;
  };
  roles: {
    primary: string;
    subRoles: string[];
    verificationNote?: string;
  };
  slogan: {
    primary: string;
    supportingPhrase: string;
  };
  cta: {
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
  metadata: {
    label: string;
    value: string;
  }[];
}

export interface PlaceholderSection {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  phase: string;
  neededData: string[];
}
