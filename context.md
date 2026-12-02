# Portfolio — Project Context

Permanent context for this repo. Update it on every significant change.

## A. Personal information
- Name: Abhijit Biswal
- GitHub: https://github.com/abhijitbiswal1902
- Repo: https://github.com/abhijitbiswal1902/Portfolio (default branch: `master`)
- Positioning: Software Engineer | Cloud, Full-Stack & AI (editable in `src/data/profile.ts`)
- Education: B.E. Computer Science, Dayananda Sagar College of Engineering, Bengaluru, 2026.
  - **CONFIRM:** completion status. CGPA is not published: old site said 8.82, later resume says 8.79.
- Email / LinkedIn: from the old site — **CONFIRM** before publishing. Location Bengaluru — **CONFIRM**.
- No phone or address is published, by design.

## B. Experience (both `verified: false` → hidden in production)
- **Rubrik** — Customer Success Intern / Apprentice, Cloud & Data Platform. Feb 2026 – Feb 2027 (apprenticeship).
  **CONFIRM** title, end date, location, and add 2–4 non-confidential outcomes. No internal details, customers or metrics.
  The internal "Customer Intelligence" hackathon prototype must NOT be published.
- **DRDO** — AI Engineer Intern, Mar–Jun 2025, hybrid. Ollama (Llama/Phi), Express.js, React.js, LangChain ingestion.
  **CONFIRM** model names/architecture. Old site called it "AI-ML Research Intern" with metrics
  (30% latency, 20% throughput, 35%, 50%, 95% accuracy) — all unverified and deliberately omitted.

## C. Projects (`src/data/projects.ts`)
Featured: FleetSync (large card), Ollama Chatbot V2, Instant Arogya, Community of Gamerz.
Repo URLs come from the old site; **not yet verified** as public/matching (network check was not possible).
Tags for Instant Arogya are empty — no stack known. No `liveUrl` set for any project (none verified).
Not featured: AI-Powered Chatbot (OllamaChatbot2 — FastAPI vs Express/SQLite unclear).
Architecture notes, features and future improvements are not documented yet — add when known.

## D. Technical skills (`src/data/skills.ts`)
Languages, Frontend, Backend, Databases, Cloud & DevOps, AI & ML, Fundamentals, Tools.
Later-context items (Python, Express, REST, SQLite, EC2/S3, CI/CD, GitHub Actions, Jenkins, LangChain, DSA,
distributed systems) are included — **prune anything you wouldn't discuss in an interview**. No levels/bars.

## E. Design system
- Inspiration (not copied): https://www.shuence.com/
- Palette (HSL tokens in `src/app/globals.css`): bg ~#101318, surface ~#171D25, text ~#F4F5F7,
  muted ~#A0A8B3, single blue accent. Borders over shadows; no glow.
- Type: Geist Sans; Geist Mono only for small labels/metadata (`.section-label`, `.chip`).
- Layout: `.wrap` (max-w-6xl, 20/32px gutters), large section spacing, numbered section labels.
- Projects: one full-width featured card + 3-column supporting cards.
- Motion: CSS only. Hero `rise` animation; `[data-reveal]` scroll fade via `RevealObserver`.
  Everything is visible without JS and under `prefers-reduced-motion`.
- Nav: sticky, IntersectionObserver active section, mobile menu (Esc closes), skip link.

## F. Technical architecture
- Next.js 15.2.3 App Router, React 18.3, TS, Tailwind 3.4. Single route `/`, static prerender.
- `src/data/*` content + types; `src/components/sections/*` sections; `layout/*` header/footer;
  `ui/project-card.tsx`, `ui/reveal-observer.tsx`. Remaining `ui/*` are unused shadcn leftovers.
- `isVisible()` (in `src/data/types.ts`) hides `verified:false` items when `NODE_ENV=production`.
  A section with no visible items is removed from the page and nav.
- Env vars (names only): `NEXT_PUBLIC_SITE_URL`.
- Deploy: Vercel. `apphosting.yaml` is a Firebase leftover.
- Legacy, now unused: `src/ai/*` (Genkit portfolio-suggestion flow), `docs/blueprint.md`, Firebase/Genkit deps.

## G. Content management
| What | File |
| --- | --- |
| Hero intro, title, About text, education, links, resume path, portrait | `src/data/profile.ts` |
| Experience | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Achievements | `src/data/achievements.ts` |
| Site title/description/OG | `src/app/layout.tsx` |
Resume: set `resumeUrl` in profile.ts (currently `/ABHIJIT_BISWAL_OCT2025.pdf`, outdated; set `null` to hide).

## H. Development history
**2026-12-02 — redesign**
- Cloned repo (was empty local dir). Replaced starry/video hero, glow borders, fake contact form.
- Centralized typed data in `src/data/`; rebuilt all sections and layout; new palette.
- Removed: fake contact server action + form (only `console.log`s), empty AI-assistant stubs, old project-card.
- Fixed pre-existing TS errors (bad `dp.jpg` import, duplicate `codeUrl`); disabled `ignoreBuildErrors`/`ignoreDuringBuilds` in `next.config.ts`.
- Missing assets noted: `public/videos/herosection.mp4` never existed.
- Dependencies: none added/removed.
- Known issues: ESLint not configured; `cog.png` is 7.5 MB (optimized at runtime by next/image, but worth compressing); unused deps (firebase, genkit, recharts, many Radix) bloat install; not visually tested in a browser at mobile/tablet/desktop widths.
- Pending: confirm items in sections B–D, set `verified: true`, add screenshots to README, update resume, set `NEXT_PUBLIC_SITE_URL`.

## I. Future improvements
- Case-study pages per project; real screenshots for Instant Arogya/others; real OG image.
- Contact form with a real delivery service (only if wanted).
- Prune unused dependencies and shadcn components; set up ESLint.
