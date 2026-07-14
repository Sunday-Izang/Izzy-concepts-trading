export function KeyTakeaways({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-10 rounded-xl border border-accent/40 bg-surface p-5 sm:p-6">
      <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-accent">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 3 1.9 5.8H20l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8L4 8.8h6.1L12 3Z" />
        </svg>
        Key takeaways
      </h2>
      <div className="mt-3 text-[0.95rem] leading-relaxed [&_li]:mt-2 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:pl-5 [&_li::marker]:text-accent">
        {children}
      </div>
    </aside>
  );
}
