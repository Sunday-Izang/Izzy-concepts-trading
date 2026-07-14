import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">404</p>
      <h1
        className="mt-3 text-3xl font-semibold tracking-tight text-ink"
        style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
      >
        Page not found
      </h1>
      <p className="mt-3 text-muted">
        That page doesn&apos;t exist — but the curriculum does.
      </p>
      <Link
        href="/academy"
        className="mt-8 inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-bg"
      >
        Go to the Academy
      </Link>
    </div>
  );
}
