import ProjectCard from '@/components/ui/project-card';
import type { Project } from '@/data/types';

export default function ProjectsSection({ items }: { items: Project[] }) {
  const featured = items.find((p) => p.featured) ?? items[0];
  const rest = items.filter((p) => p !== featured);

  return (
    <section id="projects" className="border-t border-border py-24 sm:py-32">
      <div className="wrap">
        <div data-reveal>
          <p className="section-label">03 — Selected work</p>
          <h2 className="section-title mt-4 max-w-2xl">Things I’ve built</h2>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {featured && (
            <div className="lg:col-span-3">
              <ProjectCard project={featured} featured />
            </div>
          )}
          {rest.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
