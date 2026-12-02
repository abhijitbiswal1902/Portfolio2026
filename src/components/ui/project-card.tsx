import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/data/types';

export default function ProjectCard({
  project,
  featured = false,
  priority = false,
}: {
  project: Project;
  featured?: boolean;
  priority?: boolean;
}) {
  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary/50 ${
        featured ? 'lg:flex-row' : ''
      }`}
      data-reveal
    >
      <div
        className={`relative overflow-hidden bg-secondary ${
          featured ? 'aspect-[16/10] lg:aspect-auto lg:w-3/5' : 'aspect-[16/10]'
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          priority={priority}
          sizes={featured ? '(min-width: 1024px) 640px, 100vw' : '(min-width: 1024px) 380px, 100vw'}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className={`flex flex-1 flex-col p-6 ${featured ? 'lg:w-2/5 lg:p-8' : ''}`}>
        {featured && <p className="section-label mb-3">Featured</p>}
        <h3 className={`font-semibold text-foreground ${featured ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
          {project.title}
        </h3>
        <p className="mt-3 leading-relaxed text-muted-foreground">{project.summary}</p>

        {project.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center gap-5 pt-6 text-sm">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
            >
              <Github className="h-4 w-4" aria-hidden /> Code
              <span className="sr-only"> for {project.title} (opens in new tab)</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-primary"
            >
              Live <ArrowUpRight className="h-4 w-4" aria-hidden />
              <span className="sr-only"> demo of {project.title} (opens in new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
