
import { Link, NavLink } from "react-router";
import { Search, Bookmark } from "lucide-react";

import { Logo } from "../common/Logo";
import { Container } from "../ui/Container";
import { primaryNavigation } from "./navigation";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <Logo />

          {/* Desktop navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 xl:flex"
          >
            {primaryNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `whitespace-nowrap text-sm transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-muted hover:text-foreground"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 xl:flex">
            <Link
              to="/explore"
              aria-label="Search artworks"
              className="rounded-sm p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <Search size={19} />
            </Link>

            <Link
              to="/collections"
              aria-label="My collections"
              className="rounded-sm p-2 text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <Bookmark size={19} />
            </Link>

            <Link
              to="/compare"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-sm border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-raised"
            >
              Compare Art
            </Link>
          </div>

          {/* Mobile and tablet navigation */}
          <div className="xl:hidden">
            <MobileNavigation />
          </div>
        </div>
      </Container>
    </header>
  );
}
