import Link from "next/link";
import { nav, riskWarning, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <p
              className="text-lg font-semibold text-ink"
              style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
            >
              Izzy Concepts
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{site.tagline}.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/academy/glossary" className="text-muted transition-colors hover:text-ink">
                  Glossary
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 rounded-lg border border-line bg-surface p-4 sm:p-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
            Risk warning
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
            {riskWarning}
          </p>
        </div>

        <p className="mt-8 text-xs text-faint">
          © {new Date().getFullYear()} Izzy Concepts. Educational content only — not investment advice.
        </p>
      </div>
    </footer>
  );
}
