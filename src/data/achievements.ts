import type { Achievement } from './types';

/**
 * All items are `verified: false` on purpose: the brief requires exact event
 * names, dates and proof to be confirmed first. In production the whole section
 * is hidden until at least one item is set to `verified: true`.
 */
export const achievements: Achievement[] = [
  {
    id: 'hackaventus-2024',
    title: 'Second Prize — HackAventus 2024',
    detail: 'Placed second at the HackAventus 2024 hackathon.',
    date: '2024',
    verified: false,
  },
  {
    id: 'web3-cog',
    title: 'First Place — Web3.0 competition',
    detail: 'Won first place with Community of Gamerz.',
    // TODO: date and organizer to confirm.
    verified: false,
  },
  {
    id: 'recursive-2024',
    title: 'Hosted Recursive 2024',
    detail: 'Hosted a 24-hour national-level hackathon at DSCE.',
    date: '2024',
    verified: false,
  },
  {
    id: 'clash-of-code-2023',
    title: 'Organized Clash of Code 2023',
    // TODO: verify the "300+ coders" figure before restoring it.
    detail: 'Organized a coding competition at DSCE.',
    date: '2023',
    verified: false,
  },
  {
    id: 'oscode',
    title: 'Co-lead — OSCODE DSCE Chapter',
    detail: 'Co-led the OSCODE chapter at DSCE.',
    // TODO: verify role and dates (previously "2023–2026").
    verified: false,
  },
];
