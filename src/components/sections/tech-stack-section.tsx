import { Brain, Cloud, Code2, Cpu, Database, LayoutTemplate, Server, Wrench, type LucideIcon } from 'lucide-react';
import type { SkillGroup } from '@/data/types';

const icons: Record<SkillGroup['icon'], LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  database: Database,
  cloud: Cloud,
  brain: Brain,
  cpu: Cpu,
  wrench: Wrench,
};

export default function TechStackSection({ groups }: { groups: SkillGroup[] }) {
  return (
    <section id="skills" className="border-t border-border py-24 sm:py-32">
      <div className="wrap">
        <div data-reveal>
          <p className="section-label">04 — Skills</p>
          <h2 className="section-title mt-4">Tools I work with</h2>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((g) => {
            const Icon = icons[g.icon];
            return (
              <div key={g.id} className="bg-background p-6" data-reveal>
                <Icon className="h-5 w-5 text-primary" aria-hidden />
                <h3 className="mt-4 text-sm font-semibold text-foreground">{g.label}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
