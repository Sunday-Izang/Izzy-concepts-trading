const styles = {
  info: { border: "border-tier-blue/40", label: "Note", text: "text-tier-blue" },
  tip: { border: "border-tier-green/40", label: "Tip", text: "text-tier-green" },
  warning: { border: "border-tier-gold/50", label: "Caution", text: "text-tier-gold" },
} as const;

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: keyof typeof styles;
  title?: string;
  children: React.ReactNode;
}) {
  const s = styles[type];
  return (
    <aside className={`my-6 rounded-lg border ${s.border} bg-surface px-4 py-3.5 sm:px-5`}>
      <p className={`text-xs font-semibold uppercase tracking-wider ${s.text}`}>
        {title ?? s.label}
      </p>
      <div className="mt-1.5 text-[0.95rem] leading-relaxed text-ink [&>p]:mt-2 [&>p:first-child]:mt-0">
        {children}
      </div>
    </aside>
  );
}
