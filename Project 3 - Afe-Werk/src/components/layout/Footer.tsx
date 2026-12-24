
import { Link } from "react-router";

import { Logo } from "../common/Logo";
import { Container } from "../ui/Container";
import {
  primaryNavigation,
  secondaryNavigation,
} from "./navigation";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container>
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Logo />

            <p className="mt-5 max-w-md text-sm leading-7 text-muted">
              AFE-WERK is a digital museum dedicated to discovering,
              exploring, and understanding art across cultures,
              historical periods, and artistic movements.
            </p>
          </div>

          {/* Explore links */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Explore
            </h3>

            <nav aria-label="Footer exploration links">
              <ul className="flex flex-col gap-3">
                {primaryNavigation.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Information links */}
          <div>
            <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Information
            </h3>

            <nav aria-label="Footer information links">
              <ul className="flex flex-col gap-3">
                {secondaryNavigation.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}

                <li>
                  <Link
                    to="/compare"
                    className="text-sm text-muted transition-colors hover:text-foreground"
                  >
                    Compare Artworks
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} AFE-WERK. All rights reserved.
          </p>

          <p>
            Inspired by the artistic legacy of Afewerk Tekle.
          </p>
        </div>
      </Container>
    </footer>
  );
}
