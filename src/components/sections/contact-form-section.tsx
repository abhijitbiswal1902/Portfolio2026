import { ArrowUpRight } from 'lucide-react';
import type { Profile } from '@/data/types';

/**
 * No form on purpose: there is no delivery backend, and the brief forbids a form
 * that silently does nothing. A mailto link is real and works everywhere.
 */
export default function ContactSection({ profile }: { profile: Profile }) {
  return (
    <section id="contact" className="border-t border-border py-24 sm:py-32">
      <div className="wrap" data-reveal>
        <p className="section-label">06 — Contact</p>
        <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
          Let’s talk about what you’re building.
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          The fastest way to reach me is email.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            {profile.email} <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
          >
            LinkedIn<span className="sr-only"> (opens in new tab)</span>
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-card"
          >
            GitHub<span className="sr-only"> (opens in new tab)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
