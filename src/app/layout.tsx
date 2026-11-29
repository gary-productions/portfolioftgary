import type { Metadata, Viewport } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const fontDisplay = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
  display: "swap",
  preload: true,
});

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
  display: "swap",
  preload: true,
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
  preload: true,
});

// Canonical site URL configured from environment variable with safe placeholder
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ompawar.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Om Pawar — Full-Stack Developer (MERN)",
  description:
    "Portfolio of Om Pawar, Full-Stack Developer specializing in MERN stack web applications and responsive interfaces.",
  authors: [{ name: "Om Pawar", url: siteUrl }],
  creator: "Om Pawar",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Om Pawar — Full-Stack Developer (MERN)",
    description:
      "Full-stack software developer building production web applications, MERN stack systems, and interactive digital experiences.",
    url: siteUrl,
    siteName: "Om Pawar Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${siteUrl}/assets/images/king-fallback.png`,
        width: 1024,
        height: 1024,
        alt: "Chrome Chess King — Om Pawar Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Om Pawar — Full-Stack Developer (MERN)",
    description:
      "Full-stack software developer building production web applications, MERN stack systems, and interactive digital experiences.",
    images: [`${siteUrl}/assets/images/king-fallback.png`],
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Verified Person JSON-LD Schema (Strictly verified fields)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Om Pawar",
    jobTitle: "Full-Stack Developer",
    url: siteUrl,
    email: "ompawar2897@gmail.com",
    sameAs: [
      "https://github.com/gary-production-ft",
      "https://www.linkedin.com/in/om-pawar-b6337b320/",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "KBTCOE",
    },
    knowsAbout: [
      "Full-Stack Development",
      "MERN Stack",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TypeScript",
      "Next.js",
      "Three.js",
    ],
  };

  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-obsidian text-white font-sans selection:bg-silver selection:text-obsidian antialiased">
        {/* Accessible Keyboard Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border focus:border-white focus:bg-obsidian focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
        >
          SKIP TO PRIMARY CONTENT
        </a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
