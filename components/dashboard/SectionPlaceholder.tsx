export default function SectionPlaceholder({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="max-w-3xl">
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--accent)]">
        {eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] md:text-base">
        {description}
      </p>

      <div className="mt-8 rounded-xl border border-black/10 bg-white p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
          Coming next
        </p>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Editing tools for this page will live here. For now, this dashboard is
          the starting point for managing Double L Builders website content.
        </p>
      </div>
    </section>
  );
}
