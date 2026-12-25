import type { ReactNode } from "react";
import Image from "next/image";
import { AaineDemo } from "./product-demos/aaine";
import { WhatisdueDemo } from "./product-demos/whatisdue";

export type PortfolioItem = {
  title: string;
  icon: string;
  subtitle: string;
  paragraphs: string[];
  href?: string;
};

// A short product animation for the top of the card, by product title. Each is
// a picture of the product, so it is announced as one image, not as controls.
const demos: Record<string, { label: string; Demo: () => ReactNode }> = {
  Whatisdue: {
    label:
      "Whatisdue: recording a payment on a project lowers the balance remaining from $3,000 to $1,500.",
    Demo: WhatisdueDemo,
  },
  aaine: {
    label: "aaine: a new client inquiry arrives at the top of a lawyer's leads inbox.",
    Demo: AaineDemo,
  },
};

export function ContentCard({
  item,
  index,
}: {
  item: PortfolioItem;
  index: number;
}) {
  const demo = demos[item.title];

  return (
    <article className="product-card">
      {demo && (
        // Sample data, so keep it out of search result snippets.
        <div
          className="product-demo"
          role="img"
          aria-label={demo.label}
          data-nosnippet=""
        >
          <div aria-hidden="true">
            <demo.Demo />
          </div>
        </div>
      )}
      <div className="product-card-top">
        <Image
          src={item.icon}
          alt=""
          width={42}
          height={42}
          className="product-symbol"
        />
        <span className="eyebrow">Product / 0{index + 1}</span>
      </div>
      <h3>{item.title}</h3>
      <p className="product-subtitle">{item.subtitle}</p>
      <div className="product-description">
        {item.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      {item.href && (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="project-link"
        >
          <span>{item.href.replace("https://", "")}</span>
          <span className="link-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      )}
    </article>
  );
}
