import Image from 'next/image';
import type { Profile } from '@/data/types';

export default function AboutMeSection({ profile }: { profile: Profile }) {
  const { education, portrait } = profile;
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4" data-reveal>
          <p className="section-label">01 — About</p>
          {portrait && (
            <div className="relative mt-6 aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                sizes="(min-width: 768px) 320px, 80vw"
                className="object-cover"
              />
            </div>
          )}
        </div>

        <div className="md:col-span-8" data-reveal>
          <h2 className="section-title max-w-2xl">
            Engineering software that holds up outside the demo.
          </h2>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <dl className="mt-10 max-w-2xl border-t border-border pt-6 text-sm">
            <dt className="section-label">Education</dt>
            <dd className="mt-2 text-foreground">{education.institution}</dd>
            <dd className="text-muted-foreground">
              {education.degree}, {education.graduation}
              {education.cgpa ? ` · CGPA ${education.cgpa}` : ''}
            </dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
