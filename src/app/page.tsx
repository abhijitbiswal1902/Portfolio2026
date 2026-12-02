import Header, { type NavLink } from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import AboutMeSection from '@/components/sections/about-me-section';
import ExperienceSection from '@/components/sections/experience-section';
import ProjectsSection from '@/components/sections/projects-section';
import TechStackSection from '@/components/sections/tech-stack-section';
import AchievementsSection from '@/components/sections/achievements-section';
import ContactSection from '@/components/sections/contact-form-section';
import RevealObserver from '@/components/ui/reveal-observer';
import { profile } from '@/data/profile';
import { experience } from '@/data/experience';
import { projects } from '@/data/projects';
import { skills } from '@/data/skills';
import { achievements } from '@/data/achievements';
import { isVisible } from '@/data/types';

export default function Home() {
  // Unverified items render only in development; production hides them.
  const visibleExperience = experience.filter(isVisible);
  const visibleProjects = projects.filter(isVisible);
  const visibleAchievements = achievements.filter(isVisible);

  const nav: NavLink[] = [
    { id: 'about', label: 'About' },
    ...(visibleExperience.length ? [{ id: 'experience', label: 'Experience' }] : []),
    ...(visibleProjects.length ? [{ id: 'projects', label: 'Work' }] : []),
    { id: 'skills', label: 'Skills' },
    ...(visibleAchievements.length ? [{ id: 'achievements', label: 'Achievements' }] : []),
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header name={profile.name} links={nav} />
      <main>
        <HeroSection profile={profile} />
        <AboutMeSection profile={profile} />
        {visibleExperience.length > 0 && <ExperienceSection items={visibleExperience} />}
        {visibleProjects.length > 0 && <ProjectsSection items={visibleProjects} />}
        <TechStackSection groups={skills} />
        {visibleAchievements.length > 0 && <AchievementsSection items={visibleAchievements} />}
        <ContactSection profile={profile} />
      </main>
      <Footer profile={profile} />
      <RevealObserver />
    </>
  );
}
