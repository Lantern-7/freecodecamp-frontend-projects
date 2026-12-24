
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X, Search, Bookmark } from "lucide-react";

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
        closeMenu();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((current) => !current)}
        className="flex h-11 w-11 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:bg-surface"
      >
        {isOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute right-0 top-14 z-50 w-[min(88vw,360px)] border border-border bg-surface p-5 shadow-2xl"
        >
          <nav aria-label="Mobile navigation">
            <div className="flex flex-col gap-1">
              {primaryNavigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-sm px-3 py-3 text-sm transition-colors ${
                      isActive
                        ? "bg-surface-raised text-accent"
                        : "text-muted hover:bg-surface-raised hover:text-foreground"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="my-4 border-t border-border" />

            <div className="flex flex-col gap-1">
              {secondaryNavigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-sm px-3 py-3 text-sm transition-colors ${
                      isActive
                        ? "bg-surface-raised text-accent"
                        : "text-muted hover:bg-surface-raised hover:text-foreground"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="my-4 border-t border-border" />

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/explore"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 border border-border px-3 py-3 text-xs text-foreground hover:bg-surface-raised"
              >
                <Search size={15} />
                Search
              </Link>

              <Link
                to="/collections"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 border border-border px-3 py-3 text-xs text-foreground hover:bg-surface-raised"
              >
                <Bookmark size={15} />
                Collections
              </Link>
            </div>

            <Link
              to="/compare"
              onClick={closeMenu}
              className="mt-3 flex w-full items-center justify-center bg-accent px-4 py-3 text-sm font-semibold text-background transition-colors hover:bg-[#c9ad78]"
            >
              Compare Artworks
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
