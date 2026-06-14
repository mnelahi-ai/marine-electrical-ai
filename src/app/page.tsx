import Link from 'next/link';
import { AppShell } from '@/components/app-shell';
import { MODULES } from '@/lib/modules';

export default function Dashboard() {
  return (
    <AppShell>
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Engineering Workspace
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Every marine electrical calculation, commissioning checklist,
          compliance reference, and AI engineering advisor — in one window.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m) => {
          const card = (
            <div
              className={`group flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition ${
                m.available
                  ? 'hover:border-accent/60 hover:bg-surface/80'
                  : 'opacity-60'
              }`}
            >
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-base font-semibold text-foreground">
                  {m.title}
                </h2>
                {!m.available && (
                  <span className="rounded border border-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted">
                    Soon
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {m.description}
              </p>
              {m.available && (
                <span className="mt-4 text-sm font-medium text-accent transition group-hover:translate-x-0.5">
                  Open →
                </span>
              )}
            </div>
          );
          return m.available ? (
            <Link key={m.slug} href={m.href} className="block">
              {card}
            </Link>
          ) : (
            <div key={m.slug}>{card}</div>
          );
        })}
      </div>
    </AppShell>
  );
}
