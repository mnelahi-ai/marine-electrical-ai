import Link from 'next/link';
import { AppShell, PageHeader } from '@/components/app-shell';
import { CALCULATORS } from '@/lib/calculators';

export default function CalculatorHub() {
  return (
    <AppShell>
      <PageHeader
        title="Engineering Calculators"
        subtitle="Deterministic, standards-referenced, export-ready. Every output cites the relevant clause."
        breadcrumb={[{ label: 'Dashboard', href: '/' }]}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CALCULATORS.map((c) => {
          const inner = (
            <div
              className={`group flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition ${
                c.available
                  ? 'hover:border-accent/60 hover:bg-surface/80'
                  : 'opacity-60'
              }`}
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-foreground">
                  {c.title}
                </h2>
                <span className="font-eng shrink-0 text-xs text-muted">
                  {c.number}
                </span>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-muted">
                {c.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {c.standards.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-accent/30 bg-accent/10 px-1.5 py-0.5 text-[10px] font-medium text-accent"
                  >
                    {s}
                  </span>
                ))}
                {!c.available && (
                  <span className="ml-auto rounded border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted">
                    Soon
                  </span>
                )}
              </div>
            </div>
          );
          return c.available ? (
            <Link
              key={c.slug}
              href={`/calculators/${c.slug}`}
              className="block"
            >
              {inner}
            </Link>
          ) : (
            <div key={c.slug}>{inner}</div>
          );
        })}
      </div>
    </AppShell>
  );
}
