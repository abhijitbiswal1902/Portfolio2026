import type { Experience } from '@/data/types';

export default function ExperienceSection({ items }: { items: Experience[] }) {
  return (
    <section id="experience" className="border-t border-border py-24 sm:py-32">
      <div className="wrap">
        <div data-reveal>
          <p className="section-label">02 — Experience</p>
          <h2 className="section-title mt-4">Where I’ve worked</h2>
        </div>

        <ol className="mt-14 divide-y divide-border border-y border-border">
          {items.map((e) => (
            <li key={e.id} className="grid gap-6 py-10 md:grid-cols-12" data-reveal>
              <div className="md:col-span-4">
                <p className="font-mono text-xs text-muted-foreground">{e.period}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{e.location}</p>
                {!e.verified && (
                  <span className="chip mt-3 border-dashed">Draft</span>
                )}
              </div>
              <div className="md:col-span-8">
                <h3 className="text-xl font-semibold text-foreground">{e.company}</h3>
                <p className="mt-1 text-muted-foreground">{e.title}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{e.overview}</p>
                {e.highlights.length > 0 && (
                  <ul className="mt-5 max-w-2xl list-disc space-y-2 pl-5 text-muted-foreground marker:text-border">
                    {e.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {e.tech.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.tech.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
