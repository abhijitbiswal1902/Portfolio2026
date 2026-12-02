/**
 * Shared content types + visibility helper.
 *
 * `verified: false` means the owner has not yet confirmed the item.
 * Unverified items are shown only in development (with a "Draft" tag) and are
 * hidden in production builds. Flip to `true` once confirmed.
 */

export interface Verifiable {
  verified: boolean;
}

export function isVisible(item: Verifiable): boolean {
  return item.verified || process.env.NODE_ENV !== 'production';
}

export interface Profile {
  name: string;
  /** Short role line shown under the name. Editable. */
  title: string;
  /** One short, specific intro for the hero. */
  intro: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  repo: string;
  /** Path inside /public, or null to hide the resume button. */
  resumeUrl: string | null;
  /** Paragraphs for the About section. */
  about: string[];
  /** Optional portrait in /public. Set to null to hide. */
  portrait: { src: string; alt: string } | null;
  education: {
    institution: string;
    degree: string;
    graduation: string;
    /** TODO: owner to confirm final CGPA (8.82 vs 8.79). Keep null until then. */
    cgpa: string | null;
  };
}

export interface Experience extends Verifiable {
  id: string;
  company: string;
  title: string;
  period: string;
  location: string;
  overview: string;
  /** 2-4 bullets. No unverified metrics. */
  highlights: string[];
  tech: string[];
}

export interface Project extends Verifiable {
  id: string;
  title: string;
  /** One-line outcome / what it does. */
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  repoUrl?: string;
  /** Only set when the URL has been verified as live. */
  liveUrl?: string;
  featured: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  /** Key into the icon map in tech-stack-section.tsx */
  icon: 'code' | 'layout' | 'server' | 'database' | 'cloud' | 'brain' | 'cpu' | 'wrench';
  items: string[];
}

export interface Achievement extends Verifiable {
  id: string;
  title: string;
  detail: string;
  /** Leave undefined if the date is unconfirmed. */
  date?: string;
}
