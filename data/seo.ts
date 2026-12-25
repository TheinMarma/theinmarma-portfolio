import type { Metadata } from "next";
import { profile } from "./portfolio";

// A page's own openGraph replaces the layout's entirely, so every page that
// sets one spreads these in.
export const openGraphDefaults = {
  type: "website",
  siteName: profile.name,
  locale: "en_US",
  images: [
    {
      url: "/social-card.png",
      width: 1200,
      height: 630,
      alt: `${profile.name}, ${profile.role}`,
    },
  ],
} satisfies Metadata["openGraph"];
