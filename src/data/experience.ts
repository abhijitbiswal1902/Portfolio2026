import type { Experience } from './types';

/**
 * Keep confidential company information out of this file.
 * No customer names, internal architecture, or unverified metrics.
 */
export const experience: Experience[] = [
  {
    id: 'rubrik',
    company: 'Rubrik',
    // TODO: confirm preferred public title.
    title: 'Customer Success Intern / Apprentice, Cloud & Data Platform',
    // TODO: confirm exact end date (apprenticeship runs to Feb 2027).
    period: 'Feb 2026 – Present',
    // TODO: confirm location / work mode.
    location: 'Bengaluru, India',
    overview:
      'Working in the Cloud & Data Platform organization, alongside technical and customer-facing teams in an enterprise data protection context.',
    // TODO: add 2-4 concrete, non-confidential outcomes.
    highlights: [],
    tech: [],
    verified: false,
  },
  {
    id: 'drdo',
    company: 'DRDO',
    title: 'AI Engineer Intern',
    period: 'Mar 2025 – Jun 2025',
    location: 'Hybrid',
    overview:
      'Built an AI assistant that runs open models locally, with a web interface and a document-ingestion pipeline.',
    // TODO: confirm model names, architecture and deliverables. Legacy metrics
    // (30% latency, 20% throughput, 35%, 50%, 95% accuracy) intentionally omitted.
    highlights: [
      'Built an AI assistant on Ollama using Llama and Phi family models.',
      'Developed a React.js frontend backed by an Express.js API.',
      'Implemented a LangChain-based pipeline for ingesting documents.',
    ],
    tech: ['Ollama', 'LangChain', 'React.js', 'Express.js'],
    verified: false,
  },
];
