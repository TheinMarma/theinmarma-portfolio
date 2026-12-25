import localFont from "next/font/local";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile, siteUrl } from "@/data/portfolio";
import { openGraphDefaults } from "@/data/seo";
import "./globals.css";

const plexSans = localFont({
  src: [
    {
      path: "./fonts/ibm-plex-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-plex-sans",
  display: "swap",
});
const plexMono = localFont({
  src: "./fonts/ibm-plex-mono-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Thein Marma — WordPress Developer & SaaS Builder",
    template: "%s · Thein Marma",
  },
  description:
    "WordPress developer and SaaS builder based in Bangladesh. Building websites for clients worldwide since 2022. Currently building Whatisdue and aaine.",
  authors: [{ name: profile.name, url: siteUrl }],
  openGraph: openGraphDefaults,
  twitter: { card: "summary_large_image", creator: "@TheinMarma" },
  // Pages are indexable by default; this lets Google show large previews.
  robots: { "max-image-preview": "large" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        {children}
      </body>
    </html>
  );
}
