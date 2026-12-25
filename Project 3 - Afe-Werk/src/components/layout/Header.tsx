
import { Bookmark, GitCompareArrows, Search } from "lucide-react";
import { Link, NavLink } from "react-router";

import { Logo } from "../common/Logo";
import { Container } from "../ui/Container";
import { primaryNavigation } from "./navigation";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const desktopNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-accent after:transition-all ${
      isActive
        ? "text-accent after:w-full"
        : "text-muted hover:text-foreground after:w-0 hover:after:w-full"
    }`;

  const iconLinkClass =
    "inline-flex h-10 w-10 items-center justify-center rounded-sm text-muted transition-colors hover:bg-surface-raised hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Brand */}
          <div className="shrink-0">
            <Logo />
          </div>

          {/* Desktop primary navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 xl:flex"
          >
            {primaryNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={desktopNavLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2 xl:flex">
            <Link
              to="/explore"
              aria-label="Search and explore artworks"
              title="Explore artworks"
              className={iconLinkClass}
            >
              <Search size={19} aria-hidden="true" />
            </Link>

            <Link
              to="/collections"
              aria-label="My collections"
              title="My collections"
              className={iconLinkClass}
            >
              <Bookmark size={19} aria-hidden="true" />
            </Link>

            <Link
              to="/compare"
              className="inline-flex items-center gap-2 border border-border px-4 py-3 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <GitCompareArrows size={16} aria-hidden="true" />
              Compare Art
            </Link>
          </div>

          {/* Mobile navigation */}
          <MobileNavigation />
        </div>
      </Container>
    </header>
  );
}
