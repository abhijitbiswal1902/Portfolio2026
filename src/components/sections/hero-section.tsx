import { ArrowDownRight, Github, Linkedin, Mail } from 'lucide-react';
import type { Profile } from '@/data/types';

export default function HeroSection({ profile }: { profile: Profile }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div className="wrap relative flex min-h-[88svh] flex-col justify-center py-24">
        <p className="section-label rise">{profile.title}</p>
        <h1
          className="rise mt-6 text-5xl font-semibold leading-[1.02] tracking-tight text-foreground sm:text-7xl lg:text-8xl"
          style={{ animationDelay: '80ms' }}
        >
          {profile.name}
        </h1>
        <p
          className="rise mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          style={{ animationDelay: '160ms' }}
        >
          {profile.intro}
        </p>

        <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            View selected work <ArrowDownRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-card"
          >
            Contact
          </a>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Resume (PDF)
            </a>
          )}
        </div>

        <ul className="rise mt-12 flex items-center gap-5 text-muted-foreground" style={{ animationDelay: '320ms' }}>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition-colors hover:text-foreground">
              <Github className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition-colors hover:text-foreground">
              <Linkedin className="h-5 w-5" />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Send an email" className="transition-colors hover:text-foreground">
              <Mail className="h-5 w-5" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
