import type { ReactNode } from "react";
import { Navigation } from "@/components/navigation";
import { DynamicYear } from "@/components/dynamic-year";
export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <footer className="site-footer">
        <span>
          © <DynamicYear initialYear={new Date().getFullYear()} /> Thein Marma.
          Built with care.
        </span>
        <a href="#main-content">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  );
}
