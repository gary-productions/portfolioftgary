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
  ],
  authors: [{ name: "Om Pawar" }],
  openGraph: {
    title: "OM PAWAR // DIGITAL STUDIO",
    description: "Full-Stack Software Engineer & Digital Architect. CODE. LIFT. DOMINATE.",
    type: "website",
    locale: "en_US",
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
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} dark`}
    >
      <body className="bg-obsidian text-white font-sans selection:bg-silver selection:text-obsidian antialiased">
        {children}
      </body>
    </html>
  );
}
