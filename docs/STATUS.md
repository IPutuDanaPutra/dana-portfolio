# Status

Living handoff for humans and agents. Keep under ~80 lines: prune done items, append decisions. Public repo: no secrets, tokens, account IDs, or private emails.

_Last updated: 2026-11-29_

## Current state
- **Stack (live since 2026-11-28, PR #13):** Next.js 16 App Router, React 19, TypeScript 6.0 strict, Tailwind 4, npm.
- **Site:** https://dana-engineering-portfolio.vercel.app. Deploy: Vercel, Git-connected, `vercel.json` sets `framework: nextjs`. `main` = Production; branches/PRs = Preview. Previews are login-protected.
- **GitHub:** public repo `dana-portfolio`, `protect-main` ruleset (PR required, linear history, no force-push, no deletion, required checks `check`, `lighthouse`, `status-updated`; `check` added 2026-11-28). Secret scanning + push protection on.
- **CI:** `ci.yml` (`check`: typecheck, lint, format, build), `lighthouse.yml` (LHCI on the built app, desktop: Performance ≥ 90; Accessibility, Best Practices, SEO ≥ 95), `status.yml` (`status-updated`: non-doc changes must update this file; `skip-status` label opts out).
- **Security:** strict CSP via per-request nonce in `proxy.ts` (no `unsafe-inline`), plus nosniff / Referrer-Policy / Permissions-Policy / X-Frame-Options in `next.config.ts`. Because of the nonce the page is rendered per request (`Cache-Control: no-store`), not served from CDN cache.
- **SEO/GEO:** metadata API (title, description, canonical, robots with `max-image-preview: large`, authors, OG/Twitter `summary`, no image yet), one JSON-LD `@graph` (`WebSite` + `ProfilePage` + `Person`, no email), `robots.ts`, `sitemap.ts`, `public/llms.txt`. Names, roles and the about text live in `lib/site.ts` (`PERSON_NAME`, `ROLES`, `ABOUT`, title, description) and feed the page, metadata, JSON-LD; keep `llms.txt` in step by hand.
- **Search Console:** URL-prefix property verified via `public/google44666976bef06fc8.html` (never delete it). `sitemap.xml` submitted 2026-11-28; first status was "Couldn't fetch" although the file served 200.

## Decisions
- 2026-11-27: PR-only workflow, squash merge, one topic per PR; branch names `type/short-desc`, Conventional Commits.
- 2026-11-27: self-host everything and keep CSS/JS out of the HTML, so new libraries never require CSP edits.
- 2026-11-27: mobile Lighthouse ~61 was measurement noise (same code scored 77–100 under machine load); not a code problem, no mobile gate.
- 2026-11-28: GitHub "keep email private" + "block pushes that expose my email" are on.
- 2026-11-28: repo renamed `manifesto` → `dana-portfolio` (GitHub redirects the old URL). The Vercel project keeps its own name, `dana-engineering-portfolio`; the site URL is unchanged.
- 2026-11-28: STATUS.md is enforced by the `status-updated` check (required in the ruleset since 2026-11-28), because convention alone is not enforced.
- 2026-11-28: migrating to Next.js + React + TypeScript + Tailwind for DX and richer UX (UI SDK, command menu, MDX case studies). Next.js chosen over Vite/Astro; Tailwind chosen over keeping plain CSS (existing component CSS is kept in `globals.css` and converted gradually). `typescript` pinned to ~6.0 (typescript-eslint supports <6.1).
- 2026-11-28: CSP stays strict via nonce, owner's explicit choice over static + `'unsafe-inline'`. Measured cost on Vercel (median TTFB, same `vercel curl` path): static 153 ms vs Next per-request 714 ms (default region) / 490 ms (`sin1`, spikes to ~1.8 s on cold start); no CDN cache. If Search Console Core Web Vitals or Lighthouse suffer, revisit: static + `'unsafe-inline'` for scripts brings TTFB back to ~150 ms.
- 2026-11-29: removed the Currently Reading section (component, data, CSS, cover image, Amazon cursor icon); owner's call.
- 2026-11-29: spacing scale is 4px (`--spacing`); margin/padding/gap/radius/box sizes are multiples of 4 (rule in CLAUDE.md). Fractional rem values were rounded (e.g. item padding 14.4→16px, item icon gap 14.4→12px), so the page is ~8–9px taller; no text re-wraps at 1280 or 390 px.
- 2026-11-29: page background is plain white (no gradient). The white veil over the fixed top/bottom edges is gone; the edges use a progressive blur like the iOS scroll edge effect (6 stacked `backdrop-filter` layers, 0.5 to 8 px, each masked to a shorter band so the ramp has no visible steps; at most 64 px tall so the avatar stays sharp at scroll 0). Hidden under `prefers-reduced-transparency`. Safari not yet tested; the build emits both prefixed and unprefixed `backdrop-filter`.
- 2026-11-29: on touch (`pointer: coarse`) small links get a ~44px hit area via an invisible `::after` (title, "beyond", footer email); layout unchanged. Visible link sizes were 20-26px tall.
- 2026-11-29: roles line is `Product Designer, Design System Architect, DesignOps, Design Engineer` (commas, no bullets) set in the system font (`--font-system`: SF Pro on Apple devices, Inter elsewhere; Apple's license forbids self-hosting SF Pro) with `letter-spacing: -0.01em`, mirrored in JSON-LD `jobTitle` and `llms.txt`.
- 2026-11-29: roles line has a glass tooltip (`components/roles-tooltip.tsx`): with a mouse it follows the pointer (offset 16/24 px, smoothed with a 60 ms time constant via the `translate` property, flipped at viewport edges, `pointer-events: none`); keyboard or touch focus anchors it under the line instead. Escape dismisses, `role="tooltip"` + `aria-describedby`, touch tap focuses the line. The kit re-reads the page behind the glass only every 120 ms unless told, so while the card moves `roles-tooltip.tsx` dispatches `glass-measure` on the glass host every frame, after queuing its next frame (10 draws in 80 frames before, 80 after); the kit is also loaded on the first mouse move so the first hover is smooth. The card is real Liquid Glass: the vendored kit `components/liquid-glass/` (bilalgursen/liquid-glass, MIT, commit 96b14d1; `glass-card`, `glass-layer`, `engine`, `dom-snapshot`, each with `// @ts-nocheck` added because of `noUncheckedIndexedAccess`; excluded from eslint/prettier). It paints the page behind into a canvas and bends it with a WebGL2 shader at the rim, so it looks the same in every browser with WebGL2; without it, or before the lazy chunk (about 33 KB gz, fetched on first hover/focus) arrives, the card is CSS glass. CSP exceptions approved by the owner (2026-11-29): `img-src data:` (kit paints inline SVG icons through data: images) and a SHA-256 for the kit's one `<style>` (`GLASS_CSS_HASH` in `proxy.ts`). After a kit upgrade, `npm run check:csp` fails until the hash is updated. The icon is a Lucide sparkles in the sprite (owner confirmed 2026-11-29): Apple's SF Symbols license does not allow web use.
- 2026-11-29: intro is now one about paragraph (owner's copy: transforms products, banking/government/health, 750+ mentored designers, Bali communities) in `--font-system`, `-0.01em`, `--color-ink`. The old lede and the "Currently at Farmacare / Trusted by" line, the brand logos (`public/assets/logos/`) and the lede hover gradient are removed.
- 2026-11-29: the "Dana" text under the photo is now the owner's signature (`public/assets/signature.png`, cropped from the transparent source, 352x128 for 88x32 display, 80x28 on mobile). It sits inside the `<h1>` with `alt="Dana"`, so the heading text is unchanged for SEO and screen readers.
- 2026-11-29: SEO/GEO aligned with the new roles (owner: SEO and GEO matter most). Title and description are the owner's own wording: `I Putu Dana Putra | Product Designer & Design System Architect` (62 chars, may truncate slightly in results) and "I Putu Dana Putra is a Bali-based Product Designer and Design System Architect for banking, government, and health. Mentor to 750+ rising designers." (full name first since people search the name). JSON-LD is one `@graph`; `Person.description` is the visible about paragraph (structured data must match page content), `worksFor` and every Farmacare mention are removed because the page no longer shows an employer. `llms.txt` now carries the about facts and the Design Engineer note. The `<h1>` signature alt is the full name (was "Dana") and the avatar alt is "Portrait of I Putu Dana Putra". No employer or invented facts are in structured data; "Bali-based" comes from the owner's description (JSON-LD `Person.address` is region Bali, country ID, no street or city). Not done: `sameAs` for Medium/Figma profiles (profile URLs not known), OG image (owner designing).
- 2026-11-29: new "Organizations that have trusted the work" section above Projects (owner's title and description). Header only for now: sentence-case title in `--font-system` 17px/600/-0.014em in `--color-ink`, description 15px/-0.01em in `--color-ink-faint` (same color as the roles line, owner's call); styles are `.trusted` in `globals.css`, it does not use the scrambling mono `SectionHeading` label. The organization list or logos are not added: names and logo files must come from the owner (check brand/NDA permission for each), and no org names are in JSON-LD or `llms.txt` yet.
- Professional email will move to the custom domain when it arrives (footer in `app/page.tsx`).

## Open / next
1. UX with UI SDK (`@ui-sdk/react` + `@ui-sdk/core` installed 2026-11-29, pinned exactly at `0.1.0-beta.17` = npm `latest`; `beta` tag is newer, upgrade deliberately; not imported anywhere yet): command menu (⌘K), project preview dialog. Use only where it earns its keep; mind the 136 KB JS baseline and the Performance gate.
2. Recheck Search Console: sitemap status, and Core Web Vitals now that pages render per request.
3. OG image (1200×630): owner is designing it. Then add `openGraph.images` in `app/layout.tsx`, switch `twitter.card` to `summary_large_image`.
4. Content phase: per-project case studies (MDX), Experience & Skills, contact/CTA. Needs owner input: target role(s), provable impact numbers (Farmacare/Samsung/Uxcel), NDA limits, single page vs separate pages.
5. Custom domain later (checklist below).

## When the official domain arrives (align everything)
1. Vercel: add the domain, set it primary, 301-redirect the old `vercel.app` URL to it. Decide then whether to rename the Vercel project to match `dana-portfolio`.
2. Code (one PR): change `SITE_URL` in `lib/site.ts` (everything derives from it); swap the footer email to the domain address.
3. Search Console: add a Domain property (DNS TXT), resubmit `sitemap.xml`; keep the old property to watch the redirect.
4. Profiles: update LinkedIn, GitHub, Medium and any link to the old URL or repo name.
5. Re-run Lighthouse CI and check headers; update this file.

## Migration findings
- Production's old HTML had `<svg hidden>` for the icon sprite; `hidden` does not apply to SVG, so it rendered as a 300×150 box and pushed the whole page ~158 px down. The port hides it properly, so content now starts ~158 px higher. Everything else matched within sub-pixel text rendering. Owner decided to keep the fix (no extra spacing).
- Next.js emits inline scripts, so `script-src 'self'` alone breaks hydration; the nonce approach was verified in a real browser (no CSP violations, interactions work).
- Next.js adds ~136 KB JS; local Lighthouse on a loaded laptop was noisy (58–89), but the CI runner passes the Performance ≥ 90 gate.
- Vercel functions run in `sin1` (`vercel.json` `regions`) to cut per-request latency for Asian visitors.

## Gotchas
- Do not use the Liquid Glass kit for the full-width top/bottom edge blur. Tried 2026-11-29: one fixed 64 px glass band took scrolling from 16.7 ms to about 67 ms per frame (headless, software GL), it can only fade by a CSS mask (one blur radius cross-faded over sharp text, not progressive), and a full-width band has no rim to refract. Keep the native 6-layer `backdrop-filter` edge fade, which is the iOS scroll-edge effect.
- Write `backdrop-filter` only, never a hand-written `-webkit-backdrop-filter` next to it: the build then emitted only the prefixed one and Chrome never applied any blur (edge fade, avatar bottom blur, cursor pill were all unblurred in production after the Next migration until 2026-11-29). Check `getComputedStyle(el).backdropFilter` in a real browser (headless screenshots don't render it).
- `gh pr merge` may print a git error about `main` being checked out in another worktree; the merge still succeeds. Verify with `gh pr view <n> --json state`.
- Deleting a PR's base branch auto-closes stacked child PRs; recreate against `main`.
- LHCI runs against `next start` after `npm run build`; no static dir anymore.
- Paradev browser panes are throttled like background tabs (rAF/timers slow); test animations with your own headless Chrome over CDP.
- Tailwind Preflight differs from browser defaults (inline `img` becomes block, links lose underline); fixes live at the top of `app/globals.css`.
- Check Previews with `vercel curl <path> --deployment <url>` (they sit behind login).
- Lighthouse numbers on a busy laptop are noisy; trust CI runners.
- Don't `git add -A` blindly; `.lighthouseci/` is ignored but check `git status` first.
