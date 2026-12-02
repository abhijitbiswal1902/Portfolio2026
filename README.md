# Abhijit Biswal — Portfolio

Single-page portfolio built with Next.js 15 (App Router), React 18, TypeScript and Tailwind CSS.
Project context and decisions live in [`context.md`](./context.md).

## Screenshots

_TODO: add screenshots of the hero and projects sections (e.g. `docs/screenshots/`)._

## Tech stack

Next.js 15.2 · React 18 · TypeScript · Tailwind CSS 3 · Geist / Geist Mono · lucide-react

## Local setup

```bash
npm install
npm run dev        # http://localhost:9002
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server on port 9002 (shows draft content) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build` | Production build (type-checked; hides unverified content) |
| `npm start` | Serve the production build |

ESLint is not configured in this repo (`npm run lint` opens an interactive setup prompt).

## Editing content

All content is in `src/data/`. Items with `verified: false` show (with a "Draft" tag) in dev
only and are hidden in production. Set `verified: true` once confirmed. See `context.md`.

## Deployment (Vercel)

1. Import the GitHub repo in Vercel (framework: Next.js, defaults are fine).
2. Set `NEXT_PUBLIC_SITE_URL` to the production URL so social previews resolve.
3. Deploy. Pushes to the default branch redeploy automatically.

`apphosting.yaml` is a leftover from Firebase App Hosting and is not used by Vercel.

## Repository

https://github.com/abhijitbiswal1902/Portfolio
