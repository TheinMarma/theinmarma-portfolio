import type { Metadata } from "next";
import Link from "next/link";
import PortfolioLayout from "./(portfolio)/layout";

export const metadata: Metadata = {
  title: "Page not found",
  description: null,
};

export default function NotFound() {
  return (
    <PortfolioLayout>
      <section className="not-found" aria-labelledby="not-found-heading">
        <p className="eyebrow">404</p>
        <h1 id="not-found-heading">
          Page not found<span className="name-period">.</span>
        </h1>
        <p>This page doesn&apos;t exist or has moved.</p>
        <div className="hero-actions">
          <Link href="/" className="button-primary">
            Back to home
          </Link>
          <Link href="/cv/" className="text-link">
            View my CV <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </PortfolioLayout>
  );
}
