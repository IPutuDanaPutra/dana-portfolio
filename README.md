# dana-portfolio

The source of I Putu Dana Putra's portfolio: selected work (case studies), mentoring stories, slide decks and a few notes on engineering, AI and design.

Next.js (App Router) · React 19 · TypeScript (strict) · Tailwind CSS 4 · deployed on Vercel.

## Quick start

Needs Node 20.9 or newer.

```bash
npm ci
npm run dev          # http://localhost:3000
```

The site runs without any environment variable. Optional, set in the host (never committed):

| Variable                                                    | What it does                                      |
| ----------------------------------------------------------- | ------------------------------------------------- |
| `DS_PASSWORD_HASH`                                          | Unlocks the password-protected Design System page |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`, `NEXT_PUBLIC_UMAMI_DOMAINS` | Privacy-friendly analytics; off when unset        |

Liquid Glass only draws in a production build: use `npm run build && npm run start` when you work on it.

## Scripts

| Command                | Purpose                        |
| ---------------------- | ------------------------------ |
| `npm run dev`          | Dev server                     |
| `npm run build`        | Production build               |
| `npm run start`        | Serve the production build     |
| `npm run typecheck`    | `tsc --noEmit`                 |
| `npm run lint`         | ESLint, zero warnings allowed  |
| `npm run format`       | Prettier, write                |
| `npm run format:check` | Prettier, check (what CI runs) |

Before every push: `npm run typecheck && npm run lint && npm run format:check && npm run build`.

## Project map

```
app/                 routes, layout and metadata, globals.css (theme tokens), robots.ts, sitemap.ts
  work/              /work and one folder per case study (page.tsx each)
  mentoring/         BRI, GEMASTIK and Samsung Solve for Tomorrow stories
  slides/[slug]/     slide decks
components/          UI. Server Components by default; "use client" only where interaction needs it
  project/           the case-study page kit (ProjectPage, Figure, Stats, ReadNext, video, atlas, ...)
  glass/             the Liquid Glass system
lib/                 typed content (one *-pages.ts per case study), site.ts, work.ts (the cards)
proxy.ts             per-request CSP nonce
public/              static files: assets/ (images, fonts, video), llms.txt, the Search Console file (keep it)
private/             pictures of the password-protected page, served only through a gated route
docs/                STATUS.md, COMPONENTS.md and tools/
```

| Route                                | What it is                                         |
| ------------------------------------ | -------------------------------------------------- |
| `/`                                  | Home: about, selected work, mentoring, decks, wall |
| `/work`                              | All projects, in chapters                          |
| `/work/<slug>`                       | One case study                                     |
| `/work/farmacare-design-system/open` | Password-protected page                            |
| `/mentoring/<story>`                 | Mentoring case studies                             |
| `/slides/<slug>`                     | A slide deck                                       |

## Documentation

| File                   | Read it for                                                                |
| ---------------------- | -------------------------------------------------------------------------- |
| `CLAUDE.md`            | The working agreement and hard rules (branching, CSP, spacing, secrets)    |
| `docs/STATUS.md`       | Where the project stands: decisions, open items, gotchas, audit history    |
| `docs/COMPONENTS.md`   | Every component, the design language, Liquid Glass, sounds, how to measure |
| `docs/tools/README.md` | The image bakers and measuring scripts                                     |
| `AGENTS.md`            | Written by `next dev`; points agents at the bundled Next.js docs           |

## Conventions

- **Spacing** is a 4px scale: margin, padding, gap, radius and box sizes are multiples of 4. Hairlines and em-based optical tweaks are exempt.
- **CSP is strict** (nonce, no `unsafe-inline`). No inline `style=""`, no inline scripts, no external hosts: colours and widths go through `data-*` attributes and CSS, assets are self-hosted under `public/assets/`.
- **Pictures** are baked, not dropped in: see `docs/tools/README.md`. File names say what the picture shows. A changed file needs a new name (the cache lasts a week).
- **TypeScript stays strict**: no `any`, no `@ts-ignore`. Pin beta libraries exactly.
- **Content** is copied verbatim from the owner's handoffs; anything new is flagged in `docs/STATUS.md` for approval.

## Adding a case study

1. Put the copy and picture list in `lib/<name>-pages.ts`.
2. Build `app/work/<slug>/page.tsx` from the parts in `components/project/`.
3. Add the card to `lib/work.ts`. The sitemap and `/work` read it; no other list to edit.
4. Bake the pictures and the card cover (`docs/tools/`), then add the page to `public/llms.txt`.
5. Record it in `docs/STATUS.md` and `docs/COMPONENTS.md` in the same PR.

## Workflow and quality gates

`main` is production. The `protect-main` ruleset requires a PR, linear history and passing checks, and forbids force-push and deletion. Flow:

1. Branch off `main`, commit, push.
2. Open the Preview URL Vercel makes for the branch and check it.
3. Open a PR (template in `.github/`) and merge. The merge ships to production.

PR checks: `CI` (typecheck, lint, format, build), `Lighthouse` (built app, desktop preset: Performance ≥ 90; Accessibility, Best Practices and SEO ≥ 95) and `Status` (a change outside `docs/` and `*.md` must update `docs/STATUS.md`, or carry the `skip-status` label). Run Lighthouse locally with `npm run build && npx -y @lhci/cli@0.15.x autorun`.

Rollback: Vercel dashboard, Deployments, Instant Rollback.

## Changing the domain

Change `SITE_URL` in `lib/site.ts`: canonical, Open Graph, JSON-LD, `robots` and `sitemap` all derive from it. Then follow the checklist in `docs/STATUS.md`.
