import type { Achievement } from '@/data/types';

export default function AchievementsSection({ items }: { items: Achievement[] }) {
  return (
    <section id="achievements" className="border-t border-border py-24 sm:py-32">
      <div className="wrap">
        <div data-reveal>
          <p className="section-label">05 — Achievements</p>
          <h2 className="section-title mt-4">Recognition &amp; leadership</h2>
        </div>

        <ul className="mt-14 divide-y divide-border border-y border-border">
          {items.map((a) => (
            <li key={a.id} className="grid gap-2 py-6 md:grid-cols-12 md:gap-6" data-reveal>
              <p className="font-mono text-xs text-muted-foreground md:col-span-3 md:pt-1">
                {a.date ?? ''}
                {!a.verified && <span className="chip ml-2 border-dashed">Draft</span>}
              </p>
              <div className="md:col-span-9">
                <h3 className="font-medium text-foreground">{a.title}</h3>
                <p className="mt-1 text-muted-foreground">{a.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
