import { ArrowUp } from 'lucide-react';
import type { Profile } from '@/data/types';

export default function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-border">
      <div className="wrap flex flex-col items-start justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {profile.name}
        </p>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a
            href={profile.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Source
          </a>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground">
            Back to top <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
