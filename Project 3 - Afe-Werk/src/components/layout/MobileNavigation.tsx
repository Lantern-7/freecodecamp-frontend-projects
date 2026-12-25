
import { useEffect, useState } from "react";
import {
  Bookmark,
  GitCompareArrows,
  Menu,
  Search,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router";

import {
  primaryNavigation,
  secondaryNavigation,
} from "./navigation";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block rounded-sm py-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
      isActive
        ? "font-semibold text-accent"
        : "text-muted hover:text-foreground"
    }`;

  return (
    <div className="relative xl:hidden">
      {/* Mobile menu toggle */}
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((previous) => !previous)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {isOpen ? (
          <X size={23} aria-hidden="true" />
        ) : (
          <Menu size={23} aria-hidden="true" />
        )}
      </button>

      {/* Expandable mobile navigation */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="absolute right-0 top-full z-50 mt-3 max-h-[calc(100vh-6rem)] w-[min(90vw,24rem)] overflow-y-auto border border-border bg-background px-5 pb-7 pt-4 shadow-xl sm:px-8"
        >
          {/* Primary navigation */}
          <div className="border-b border-border pb-4">
            {primaryNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={closeMenu}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Secondary navigation */}
          <div className="border-b border-border py-4">
            {secondaryNavigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeMenu}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Additional navigation actions */}
          <div className="flex flex-col gap-1 pt-4">
            <Link
              to="/explore"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-sm py-3 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Search size={17} aria-hidden="true" />
              Search and explore artworks
            </Link>

            <Link
              to="/collections"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-sm py-3 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Bookmark size={17} aria-hidden="true" />
              My collections
            </Link>

            <Link
              to="/compare"
              onClick={closeMenu}
              className="flex items-center gap-3 rounded-sm py-3 text-sm text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <GitCompareArrows size={17} aria-hidden="true" />
              Compare artworks
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
