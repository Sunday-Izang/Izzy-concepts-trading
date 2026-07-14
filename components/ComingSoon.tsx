import Link from "next/link";

export function ComingSoon({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
        {eyebrow}
      </p>
      <h1
        className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
        style={{ fontFamily: "var(--font-source-serif), Georgia, serif" }}
      >
        {title}
      </h1>
      <p className="mt-4 max-w-xl leading-relaxed text-muted">{body}</p>
      <Link
        href="/academy"
        className="mt-8 inline-flex h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
      >
        Start learning in the Academy
      </Link>
    </div>
  );
}
