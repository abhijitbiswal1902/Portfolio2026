import type { Profile } from './types';

export const profile: Profile = {
  name: 'Abhijit Biswal',
  title: 'Software Engineer | Cloud, Full-Stack & AI',
  intro:
    'I build full-stack and AI-powered software, and work on cloud and data platforms at Rubrik.',
  // TODO: confirm preferred public location.
  location: 'Bengaluru, India',
  // TODO: verify before publishing.
  email: 'abhijitbiswal1902@gmail.com',
  github: 'https://github.com/abhijitbiswal1902',
  // TODO: verify before publishing.
  linkedin: 'https://www.linkedin.com/in/abhijit-biswal-b8559025b/',
  repo: 'https://github.com/abhijitbiswal1902/Portfolio',
  // TODO: this PDF is dated Oct 2025 — replace with the latest resume, then update the path.
  resumeUrl: '/ABHIJIT_BISWAL_OCT2025.pdf',
  about: [
    'I’m a software engineer working across cloud platforms, full-stack development and applied AI. I like turning a loosely defined problem into something people can actually use.',
    'Today I’m an apprentice in Rubrik’s Cloud & Data Platform organization, where I get close to enterprise data protection and to the technical problems customers run into. Before that, I built a local-LLM assistant as an AI engineering intern at DRDO.',
    'Outside of work I build side projects, from fleet management to document-aware chatbots, and help run developer communities and hackathons.',
  ],
  portrait: { src: '/images/dp.jpg', alt: 'Portrait of Abhijit Biswal' },
  education: {
    institution: 'Dayananda Sagar College of Engineering, Bengaluru',
    degree: 'B.E. in Computer Science Engineering',
    // TODO: confirm completion status.
    graduation: '2026',
    cgpa: null,
  },
};
