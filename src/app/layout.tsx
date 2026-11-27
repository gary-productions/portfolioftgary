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

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://om-pawar-studio.vercel.app"
  ),
  title: "OM PAWAR // DIGITAL STUDIO",
  description:
    "Full-Stack Software Engineer & Digital Architect. Precision in code. Discipline in training. Competition in everything. CODE. LIFT. DOMINATE.",
  keywords: [
    "Om Pawar",
    "Digital Studio",
    "Full-Stack Engineer",
    "Systems Architecture",
    "Three.js",
    "Next.js",
    "AI Systems",
  ],
  authors: [{ name: "Om Pawar", url: "https://ompawar.studio" }],
  creator: "Om Pawar",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "OM PAWAR // DIGITAL STUDIO",
    description: "Full-Stack Software Engineer & Digital Architect. CODE. LIFT. DOMINATE.",
    url: "https://ompawar.studio",
    siteName: "Om Pawar Digital Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/images/king-fallback.png",
        width: 1024,
        height: 1024,
        alt: "Signature Chrome Chess King on dark reflective floor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OM PAWAR // DIGITAL STUDIO",
    description: "Full-Stack Software Engineer & Digital Architect. CODE. LIFT. DOMINATE.",
    images: ["/assets/images/king-fallback.png"],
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
  // Verified JSON-LD Schema (Strictly verified fields)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Om Pawar",
    jobTitle: "Full-Stack Software Engineer & Digital Architect",
    url: "https://ompawar.studio",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressCountry: "India",
    },
    knowsAbout: [
      "Software Engineering",
      "Full-Stack Development",
      "Systems Architecture",
      "Next.js",
      "TypeScript",
      "Three.js",
      "Artificial Intelligence",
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
