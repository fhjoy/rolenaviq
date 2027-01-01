import { Link } from "react-router";

export function LegalLinks({ className = "" }: { className?: string }) {
  return (
    <nav
      aria-label="Legal information"
      className={["flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground", className].filter(Boolean).join(" ")}
    >
      <Link to="/impressum" className="transition-colors hover:text-brand">Impressum</Link>
      <Link to="/datenschutz" className="transition-colors hover:text-brand">Datenschutz</Link>
    </nav>
  );
}
