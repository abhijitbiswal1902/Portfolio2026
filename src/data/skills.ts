import type { SkillGroup } from './types';

/**
 * Grouped, plain lists — no levels, bars or stars.
 * TODO: remove anything you would not be comfortable discussing in an interview
 * (Python, Express.js, REST APIs, SQLite, EC2/S3, CI/CD, GitHub Actions, Jenkins,
 * LangChain, DSA and distributed systems came from later career context).
 */
export const skills: SkillGroup[] = [
  { id: 'languages', label: 'Languages', icon: 'code', items: ['C', 'C++', 'JavaScript', 'Python', 'Solidity', 'HTML', 'CSS'] },
  { id: 'frontend', label: 'Frontend', icon: 'layout', items: ['React.js', 'Tailwind CSS'] },
  { id: 'backend', label: 'Backend', icon: 'server', items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'] },
  { id: 'databases', label: 'Databases', icon: 'database', items: ['MongoDB', 'MySQL', 'SQLite'] },
  { id: 'cloud', label: 'Cloud & DevOps', icon: 'cloud', items: ['AWS (EC2, S3)', 'Docker', 'CI/CD', 'GitHub Actions', 'Jenkins'] },
  { id: 'ai', label: 'AI & ML', icon: 'brain', items: ['Ollama', 'LangChain', 'Llama-family models', 'Local LLM workflows'] },
  { id: 'fundamentals', label: 'Fundamentals', icon: 'cpu', items: ['Data structures & algorithms', 'Distributed systems', 'Asynchronous processing', 'System design'] },
  { id: 'tools', label: 'Tools', icon: 'wrench', items: ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Figma', 'Canva', 'Hardhat', 'Ethers.js'] },
];
