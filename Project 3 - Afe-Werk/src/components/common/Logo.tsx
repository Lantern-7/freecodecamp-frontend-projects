
import { Link } from "react-router";

interface LogoProps {
  showSubtitle?: boolean;
  className?: string;
}

export function Logo({
  showSubtitle = true,
  className = "",
}: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="AFE-WERK home"
      className={`inline-flex flex-col items-start ${className}`}
    >
      <span className="font-serif text-2xl font-bold tracking-[0.12em] text-foreground">
        AFE-WERK
      </span>

      {showSubtitle && (
        <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.22em] text-muted">
          The Digital Museum of Art
        </span>
      )}
    </Link>
  );
}
