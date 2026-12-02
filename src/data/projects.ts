import type { Project } from './types';

/**
 * Featured projects. The first `featured: true` entry gets the large card.
 * TODO: verify each repo is public and matches its description.
 * Do not add `liveUrl` unless the deployment is verified.
 *
 * Not featured (kept out of the landing page on purpose):
 *  - AI-Powered Chatbot — https://github.com/abhijitbiswal1902/OllamaChatbot2
 *    (unclear whether this is the FastAPI or the Express/SQLite version)
 *  - Rubrik "Customer Intelligence" hackathon prototype — internal, do not publish.
 */
export const projects: Project[] = [
  {
    id: 'fleetsync',
    title: 'FleetSync',
    summary:
      'Fleet management platform for resource optimization, cost analysis, reporting and real-time vehicle tracking.',
    image: '/images/fleet.webp',
    imageAlt: 'FleetSync project preview',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    repoUrl: 'https://github.com/abhijitbiswal1902/fleetsync',
    featured: true,
    verified: true,
  },
  {
    id: 'ollama-chatbot-v2',
    title: 'Ollama Chatbot V2',
    summary:
      'A chatbot that answers natural-language questions over uploaded PDF and Excel files.',
    image: '/images/ollama2.png',
    imageAlt: 'Ollama Chatbot V2 project preview',
    tags: ['Ollama', 'LLM'],
    repoUrl: 'https://github.com/abhijitbiswal1902/ollamaChatBot3',
    featured: false,
    verified: true,
  },
  {
    id: 'instant-arogya',
    title: 'Instant Arogya',
    summary:
      'Healthcare quick-commerce concept for medicine delivery, lab tests and emergency ambulance services.',
    image: '/images/arogya.webp',
    imageAlt: 'Instant Arogya project preview',
    tags: [],
    repoUrl: 'https://github.com/abhijitbiswal1902/Instant_Arogya',
    featured: false,
    verified: true,
  },
  {
    id: 'community-of-gamerz',
    title: 'Community of Gamerz',
    summary:
      'Blockchain-based platform for gamers to showcase skills and for esports recruitment.',
    image: '/images/cog.png',
    imageAlt: 'Community of Gamerz project preview',
    tags: ['Solidity', 'Web3'],
    repoUrl: 'https://github.com/abhijitbiswal1902/COG',
    featured: false,
    verified: true,
  },
];
