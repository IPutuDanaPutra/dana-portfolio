# Components and how to reuse them

Read this after `CLAUDE.md` and `docs/STATUS.md` when you touch UI. It says what every piece is, where it lives, how
to use it again, and what already cost us time. Keep it in step with the code (same PR), like STATUS.md.

## Rules that shape every component

- Next.js App Router, React 19, TypeScript strict, Tailwind 4. Server components by default; `"use client"` only
  for interaction (the client ones are marked below). Home-page CSS is `app/globals.css`; the case study's CSS is
  `app/mentoring/case-study.css` (shared by the case studies, loaded with those routes only) plus one file per page
  (`app/mentoring/gemastik/gemastik.css`).
- Strict CSP (nonce, `style-src 'self'`): never write `style=""` in markup, never inline scripts, no external hosts.
  Scripts may set styles through the DOM (`el.style.translate = …` is allowed); state is shown with `data-*`
  attributes and classes. `img-src 'self' data:` (the lens of the glass).
- 4px spacing scale: margin, padding, gap, radius and box sizes are `calc(var(--spacing) * n)`. Hairlines (1px) and
  em-based optical tweaks are exempt. Fonts: one family, `--font-system`
  (SF Pro on Apple devices; the self-hosted Inter is only its fallback elsewhere), set on `body`, so no text can fall
  back to another face (the serif and mono fonts were unused and are gone). Tracking is optical, tighter as the type
  grows: about -0.012em at 13px, -0.02em at 16px, -0.03em at 24px, -0.04em from 40px (`body` -0.02em).
- Page width: every page's content is the home page's 644px column (`main` 692px with 24px side padding): project
  pages, /work, case studies and slide decks, figures and the deck viewer included. Nothing breaks out of it.
- Colors: ink `#161616`, `--color-ink-soft` `#5c5c5c` for secondary text (contrast 6:1), `--color-ink-faint`
  `#6e6e6e` for descriptions, small lines and the footer (5.1:1; was `#9a9a9a`, 2.8:1, until 2026-12-24), `--color-rule`
  hairlines, `--color-link` Apple blue `#0066cc`.
- Assets are self-hosted under `public/assets/`, with descriptive names (`<subject>-<width>.avif|webp`), AVIF +
  WebP, explicit `width`/`height`, `loading="lazy"` below the fold, one eager high-priority image at most.

### The owner's taste (apply it without being asked)

Elegant, sleek, minimal, professional. Quiet by default: a gray hairline at rest, no shadow on plain cards; the
interaction adds the life (a gentle lift, a soft light). Restrained color: neutral plus Apple blue where it matters
(indigo for AI, one green check); all twelve Apple colors only as a grainy aurora on the highlight cards. No fake
glass or stacked shadows in illustrations. Real Liquid Glass for floating controls, and every piece of it identical
(see below). Everything at 60 fps, contrast checked (icons too), SEO/GEO and Lighthouse untouched or better.

## Liquid Glass (the system)

One recipe for every piece of glass on the site. Do not add a second look. The lens is real: an SVG displacement map
(`components/glass/lens.ts`, the bezel optics of Glisse, MIT, see `LICENSE` there) bends, frosts and splits the colours of the live page
at the rim, as a `backdrop-filter: url(#...)`, so the compositor does all of it. A white veil and a sheen lie over it (`.lg-plate` in
`components/glass/plate.css`). Chromium only: Safari and Firefox cannot bend a backdrop and show the same plate with a plain blur. Until 2026-12-23 the same
optics ran in WebGL, which had to paint a picture of the page on the main thread (a 1.1 s freeze in the first scroll); see git history.

| Piece | File | Notes |
| --- | --- | --- |
| Plate (client) | `components/glass-plate.tsx` | `<Plate />` fills its parent, which sets the shape (border radius); it draws its map once per size. `behind={copy}` for a piece that lies still on a picture: the lens bends the copy, drawn once, free while scrolling. |
| Still plate | the same file | `<StillPlate />`: no lens, for a piece on the plain white page (back button, dots, slide arrows). |
| Surface | `components/glass-surface.tsx` | `<GlassSurface className contentClassName>`: host + plate + `.lg-content`, for the floating pieces. |
| Follow | `components/use-follow.ts` | `useFollow(ref, offsetX, offsetY)`: a fixed element trails the pointer (smoothed `translate`, flips at the edges). |

Used by: story chips (`story-carousel.tsx`: `behind` at rest, the live lens while the card turns through its pictures), the case study's
back button and info pill (`case-study/glass-bar.tsx`), the cursor pill, the roles tooltip, the poster caption.

**Performance rules (measured with `docs/tools/scroll-fps.mjs`, do not relax):**

1. Only a piece that floats over moving content has a `backdrop-filter` (`.lg-surface`, `.cs-bar`): on the three story chips it cost a
   fifth of the frames of a scroll.
2. Never put `opacity` or `will-change: opacity` on an ancestor of a `backdrop-filter`: it cuts the filter off from the page.
   The floating pieces fade through their plate and content.
3. The progressive blurs (`EdgeFade`, `StripFade`) are three layers each, not six: same curve, half the GPU work.
4. No backdrop blur on cards: bake frost into the picture (`docs/tools/bake-*.py`).
5. Nothing may paint, measure or read back the page in script while it scrolls. The lens map itself is drawn on a canvas in memory
   (`willReadFrequently`): on the graphics card, reading it back froze the page for 500 ms at the first glass pill of a size.
6. A picture has no more pixels than it shows (a half card: 640px): uploading them to the GPU is what a first scroll waits for.

## Motion

- **Reveal** (CSS only, `reveal-text` / `reveal-picture` in `globals.css`): pieces of the home page (`main.home`) and /work rise into place as
  they come up from the lower edge, tied to the scroll position (`animation-timeline: view()`) and run by the compositor. Text rises 40px and
  fades in over the first 160px; **a piece with pictures only moves** (80px over 320px; the second card of a row over 440px), because a picture
  that fades in looks like one that loads late. The text of the first two sections of the home page only moves too: it can be on the first screen, where a half-faded line would be too pale to read (contrast 4:1). Two scripted versions (IntersectionObserver) were dropped: when the machine is busy the main
  thread is late, so headings came in after their cards. **Not** on project, mentoring or slide detail pages (owner, 2026-12-23). Firefox and
  reduced motion: everything is simply there. A new kind of piece joins by its selector in that block.
- **Story pictures** (`components/story-frames.tsx`, client): while a story card is hovered with a mouse, or its link has keyboard
  focus, its `frames` (three per story, `lib/content.ts`) fade in one after another (first after 0.28 s, then every 1.5 s), come back to
  the cover and go round. The files load at the first hover and are decoded before they show. Off with reduced motion.
  The crops are in `docs/tools/story-frames/`; faces must be clear and not under the logo chip (owner).
- **WarmImages** (`components/warm-images.tsx`, client): once the page has loaded, its lazy pictures are fetched and decoded in idle
  time, so no scroll meets one that is still loading. Touch screens wait for the first scroll; data saver turns it off.
- There are **no sounds** on the site (removed 2026-12-23, owner's call; the mailbox's paper sound went too, 2026-12-24).

## Home page (`app/page.tsx`)

| Component | File | What it is |
| --- | --- | --- |
| `Avatar` (client) | `components/avatar.tsx` | Portrait that looks toward the cursor, 9 WebP frames. |
| `RolesTooltip` (client) | `components/roles-tooltip.tsx` | Roles line with a glass tooltip that trails the pointer (anchored under the line for keyboard). |
| `SectionHeader` | `components/section-header.tsx` | Sentence-case title over a softer description, every home section. |
| `OrgLogos` | `components/org-logos.tsx` | Logo wall; each logo links out and has a CSS-only tooltip. |
| `SpeakingStrip` + `MarqueeDrive` (client) + `CaptionText` | `speaking-strip.tsx`, `marquee-drive.tsx`, `caption-text.tsx` | Posters drifting sideways, slowing to a stop under pointer/focus (WCAG 2.2.2); state-driven, no CSS animation. |
| `PosterCaption` (client) | `components/poster-caption.tsx` | Glass caption that trails the pointer over a poster; the same text is an `sr-only` figcaption. |
| `StoryCarousel` (client) | `components/story-carousel.tsx` | Mentoring stories: native scroll-snap scroller, side cards `scale(.86)`, current card with a gentle shadow, a 1px gray hairline on every card (`.story::after`), glass dots, glass logo chips, arrow keys. Opens on the middle card, or on the card named by `#story-<image>`. A story with `href` gets a round ink arrow button beside the title (`.story-button`, 32px, turns Apple blue on hover and keyboard focus, the same place on every card, 44px touch target, named by the link's `aria-label` "See details: <title>"; no hover needed, the whole card is not a link). Cards are 240x360; the baked foot is 152 css px, solid in its lower 72% (109px, holds title, button and text) and a smoothstep fade above, so the picture keeps about 60% of the card and no text sits over the sharp picture (`docs/tools/bake-story-cards.py`; the clean `<image>-480.webp` is cropped to 480x720 for the card). Check after changing the copy block: `title top from the card bottom` (now 96px) must stay under 109px. |
| `WorkItem` | `components/work-item.tsx` | Row of Experiments, Writings, Communities: glyph or photo tile, title, one-liner, link over the row. |
| `CursorLabel` (client) | `components/cursor-label.tsx` | Glass pill trailing the mouse over any link with `data-cursor-text="…"`. |
| `SiteFooter` | `components/site-footer.tsx` | © + three icon links with hover pills. |
| `EdgeFade` | `components/edge-fade.tsx` | Progressive blur at the top and bottom viewport edges (three masked layers). The upper one comes in with the first 64px of a scroll (scroll-driven CSS): at the very top it only smeared what stands high on the page. |
| `IconSprite`, `Icon` | `icon-sprite.tsx`, `icon.tsx` | Lucide glyphs as an SVG sprite (`<Icon name="…" />`). Brand icons are copied from Lucide 0.469 (later versions dropped them). |
| `JsonLd` | `components/json-ld.tsx` | The home `@graph` (WebSite, ProfilePage, Person, speaking and stories ItemLists, communities). Rendered by the home page, not the layout. |
| `Analytics` | `components/analytics.tsx` | Umami through our own `/stats` path (cookieless). |

Data lives in `lib/content.ts` (`experiments`, `writings`, `communities`, `speaking`, `stories`, logos, copy),
`lib/site.ts` (URL, name, roles, about; the only place of the production URL). Story cards use
`<image>-cover-240|480.avif|webp` (the foot is baked in; regenerate with
`python3 docs/tools/bake-story-cards.py <image>-480.webp <image>`), and keep the clean `<image>-480.webp` for JSON-LD.
The `frames` of a story use the same names and recipe, baked from `docs/tools/story-frames/` with
the script's `[top]` 0 (the photo whole, its foot filled with its reflection). Card copy limits: title ≤ 40 characters, text ≤ 64, both fit two lines.

## Seasons (`lib/season.ts`)

One switch, `SEASON`, for everything that comes and goes with the year: `christmas` (the mailbox in the snow with the holiday letter, the Santa hat), `new-year` (the Roman candle and the cat), `everyday` (the plain mailbox with the letter named in `lib/mailbox.ts`). `components/season.tsx` in the root layout brings the guest at the right edge (`SeasonGuest`), `Avatar` the one on the portrait, `body[data-season]` the room they need (`globals.css`). Shared by all of them: `when-idle.ts` (mounted after `load` and an idle moment, from a chunk of its own), `over-page.ts` (`coverPage`: something lies over the page, so the poster strip, the hat and the cat rest) and `pointer-name.ts` (the glass pill at the pointer for a button in a shadow root).

## The New Year (home page and right edge)

The owner's design of 2026-12-30 (`Dana-New-Year-2027-Paradev-v8.1.zip`). A gloved hand holds a Roman candle at the right edge of every page: a press lights the fuse and sends a firework up over a night that falls on the page (eight shapes, the seventh is "2027", the eighth a frangipani), a longer press or the arrow keys take aim, a push to the right or Escape puts it away. On the home page a party hat stands on the portrait's frame; a cat peeps out from behind it, watches a mouse that comes near and fixes the hat in three scenes when it is pressed or pulled. Shapes, colours, timing and paint are the owner's; do not retune them.

| Part | Where (`components/new-year/`) |
|---|---|
| The hand | `launcher.ts` (`<dana-new-year>`, a shadow root with `launcher.css`): pointer, keyboard, pose, breath. `sky.worker.ts` draws in one frame the fireworks (`fireworks.ts`), the light on the glove and the fuse (`torch.ts`) |
| Where it is out | Wider than 1060px: always. Narrower, or lower than 520px: put away in the empty margin with an ember for a fuse; out under the footer (`body` has 128px more room), or for 3.3 s when it is called (`settle()`). The package brought it out at the top and on every scroll up: it stood on logos and text |
| The cat | `party-cat.tsx` (the hat's button, and what the page tells the cat), `cat.worker.ts`, `cat.ts` (the scene), `curiosity.ts` (what it does by itself), `poses.ts` (key frames), `face.ts` and `coat.ts` (the head: 6,400 triangles with painted fur) |
| Pictures | `public/assets/new-year/` from `docs/tools/bake-new-year.py`: 180 KB, the package's 720 KB at the sizes that are really drawn |
| Rest | The fuse goes down to an ember after 30 s without a movement, the cat stays behind the frame after 45 s, and nothing is drawn; both stop out of sight. At rest they draw 30 pictures a second, 60 when something moves. Reduced motion: still pictures, for a moment |

What cost us time:

- All drawing is in two workers: on the main thread the prototype took 67 to 194 ms of every second, now 1 to 7.
- The cat's canvas is drawn by the processor (`willReadFrequently`), 2 ms a frame: its 788 fine hairs cost the graphics card of the Intel MacBook 350 to 500 ms a second and gaps of 50 to 200 ms. Gathering the hairs into a few long paths made it worse.
- Safari now and then drops the first pictures a worker draws on a canvas (once in about twenty visits), and a canvas painted once stays empty: only the sparks were there, without a hand. The hand is painted anew every half second while anything is drawn, and hand and cat are drawn for 3 s after every change of the page (`settling`).
- A picture is decoded (`createImageBitmap`) before it goes into a sprite: the prototype sometimes kept an empty one, and the hat was a floating pompom.
- **On touch screens the page itself is the night** (`fallNight` in `launcher.ts`): `html` and `body` take the dark colour and everything on the page fades. iOS 26 Safari carries the page on behind the clock and under its toolbar, but cuts everything fixed off there: the dark cover ended in two white bars with logos in them. The canvas stays 12px clear of both edges and its lights fade out before them (`.sky.bare`). With a mouse it is still a cover. `theme-color` follows the night everywhere, and a page that arrives in the middle of it is dark too.
- After a change run `node docs/tools/new-year-check.mjs` and look at it in WebKit too (`webkit-shots.m`; it has a mouse, so for the touch version override `matchMedia` with `INIT`). Safari's own bars are only on a real iPhone.

## The mailbox (every page, lower right corner)

The owner's design of 2026-12-24 (`Dana-Mailbox-Paradev-v6.zip`): a metal box in the snow with a wax seal, on a bracket at the right edge of the screen. A click lifts the seal, the door opens, an envelope flies out and can be turned over (drag, arrow keys, button; the Bali stamp and the postmark are on the other side); a press on it unfolds a letter in three panels, in handwriting, and the signature draws itself. Closing plays it all backwards. Timings and values are the owner's; do not retune them.

| Part | Where |
|---|---|
| The letters | `lib/mailbox.ts`: `holiday` goes with the Christmas season; for any other time add an entry with its own `id` and name it in `ACTIVE_LETTER` (a new `id` makes it unread for everyone). `theme` `christmas` (snow, garland) or `base` (plain metal). The date on the postmark is in its picture: `docs/tools/postmark.svg`, then `bake-postmark.mjs` |
| Loader (client) | `components/season.tsx` (see Seasons) imports `mount.ts`, which waits for the stylesheet and the pictures of the box, so it arrives in one piece |
| Element | `<dana-mailbox>`, a shadow root: its CSS (`mailbox.css`, a hashed file, so the CSP holds) and the site's never meet, except the custom properties and `components/glass/plate.css`, which it loads too. `markup.ts`, `pictures.ts`, `garland.ts` (lights and baubles) |
| Controls | The site's own: `.round` (the glass button of the case studies, 44px) and `.pill` (14/500; `#cue` is the ink pill of the slide decks), Lucide at a 1.8 stroke, SF Pro, Apple blue on hover, focus and the unread dot. The site's glass pill names the box at the pointer (`nameAtPointer`). Only the letter itself is in handwriting |
| Scenes | `controller.ts`: `profile` (box at rest), `dispatch`, `desk` (envelope), `opening`, `reading`, `closing`, `return`; Web Animations; the letter is a native `<dialog>`. Escape goes home from anywhere. Reduced motion: no flights, everything is simply there |
| The page behind | does not scroll and rests (`createPageLock`, `mount.ts`): its running animations are paused, its edge blurs hidden and what moves by script is told (`coverPage`). It becomes `inert` only when the envelope has landed: that restyles every element, 170 ms at the click |
| The rail | `runner.ts`: the box slides along the bracket into the screen's edge until only its door and seal look out, on a critically damped spring; `snow.ts`: the snow it sheds on the way, up to 88 flakes for less than a second. Push or pull the box, press the bracket (`#toggle`, 44px), arrow keys or Escape on the keyboard. Put away it stays so for the tab |
| Where it is out | Wider than 920px: always, beside the column. Up to 920px it would stand on the content, so it looks out by 22px, in the empty margin beside the text, and comes out under the footer (`body` has 40px more room there) or when it is called; the next scroll sends it back (`settle()`). The package brings it out at the top and on every scroll up as well: it stood on logos, pictures and buttons |
| Pictures | `public/assets/mailbox/` from `docs/tools/bake-mailbox.py`: about 125 KB for the box and bracket at rest, about 290 KB more (papers, stamp, font) when somebody reaches for it. Handwriting: Caveat, self-hosted, SIL OFL |

**The Santa hat** (`components/hat/`, on `Avatar` in the Christmas season): `santa-hat.tsx` places a canvas on the upper right corner of the portrait's frame (`.santa-hat` in `globals.css`: the owner's place, size and 32deg tilt; it stays put while the head turns), `hat.worker.ts` lets the wind sway it and `hat.ts` draws the felt, a lit mesh of 2,800 triangles, 24 times a second. In a worker, because on the main thread that was 200 ms of work in every second at the top of the page (now 15). It freezes out of sight and behind an open letter, comes to rest after 30 s without a movement, and hangs still with reduced motion.

Rules that cost us time:

- The garland's animations stop while the page scrolls and after 30 s of stillness (`still`): with them a scroll lost 56 to 58 frames, now 3 to 5 in its first moment. The lights twinkle as three groups, not one by one.
- What lies still is flat. The envelope is two painted faces until its flap lifts, the shut door has no depth: every piece with a 3D transform is a layer of its own for the graphics card.
- What is about to move is drawn before (`rehearse()`, while the pointer is on the box): the box at the size it grows to, shown small (`grow()`), and the veil and the envelope at opacity .001. The very first flight in a fresh browser shows 92 to 96% of its frames on the owner's 2020 MacBook (46 to 62% before).
- Moving pieces get their `transform` directly (`runner.ts`), not through a custom property above them: that restyles all of the box in every frame (sliding: 205 ms of work a second instead of 525).
- DevTools counts a frame as dropped when only the garland or the hat moved: count `Display::DrawAndSwap` in a trace instead (60 a second at rest and while sliding).
- One blur over the page, the veil's; no `backdrop-filter` on the dialog or the buttons.
- An `<img>` with `width` and `height` attributes needs `height: auto` when the CSS sets its width: the postmark was once squeezed to a sliver.
- No SVG with `<text>` as an `<img>`: the browser looks its fonts up on the spot (290 ms).
- Class names in the shadow root are short: check that a new one is free (a `.socket` for the lamps once painted the latch gold).
- After a change run `node docs/tools/mailbox-check.mjs` **and look at every scene, in WebKit too** (`docs/tools/webkit-shots.m`).

## BRI case study (`/mentoring/bri`)

| Piece | File |
| --- | --- |
| Page, metadata | `app/mentoring/bri/page.tsx` (server), styles `app/mentoring/case-study.css` (shared with the GEMASTIK page) |
| Copy (verbatim) and flags | `lib/bri-case-study.ts`: `briCase`, `briPhotos`, `BRI_CASE_PUBLISHED`, `BRI_CASE_LINKED` |
| `GlassBar` (client) | `components/case-study/glass-bar.tsx`: round back button + title/description pill, sticky, two glass pieces |
| `PolaroidBoard` (client) | `components/case-study/polaroid-board.tsx`: four square polaroids, draggable anywhere in the board (mouse, touch, pen, arrow keys), z-order on grab |
| Blocks | `components/case-study/blocks.tsx`: `Section` (optional `kicker` above the H2), `Paragraphs`, `Chip`, `Tile`, `Num`, `Steps` (the card row with arrows), `Shift` (two cards and an arrow, the second highlighted) |
| Illustrations | `components/case-study/illustrations.tsx`: four flat SVGs (inline, classes `il-*` in the CSS), two gently animated |
| Icons | `components/case-study/glyph.tsx`: Lucide 0.469 glyphs inline (`<Glyph name x y size />`); add one by copying its paths from the `lucide-static@0.469.0` package |
| JSON-LD | `components/case-study/case-json-ld.tsx`: `<CaseJsonLd path headline description abstract image about mentions? photos? />` → Article + Event + (Organizations, ImageObjects) + BreadcrumbList; one component for every case study |

Patterns: cards are white with a gray hairline (`.cs-step`, `.cs-card`, …), no shadow; only the emphasized step
takes a ring. One highlight card per page (`data-tone="strong"`; BRI: "Choose what we should", GEMASTIK: the jury card) is a deep base with the `--aurora` fan (all twelve
Apple colors from the top right corner), grain from `public/assets/noise.webp`, white text sitting in the dark part
(contrast ≥ 5.6 measured by pixel sampling). Links lift: `.cs-more-card` (hairline at rest; on hover/focus it rises
4px and the aurora grows from its corner). Motion is only in `@media (prefers-reduced-motion: no-preference)`.
The other highlighted cards are `data-tone="frost"` (`.cs-card`, `.cs-step`; white, a 16% hairline, a soft low shadow and the `noise.webp` grain rising from the foot, ink text; `Lane` takes `finalTone="frost"`, its text colours in `teaching.css`). Rule from the 2026-12-21 tidy: no more than one aurora card per page, and a picture stays only if it says something the cards beside it do not. The decision panels of BRI (`.cs-decisions .cs-art`) are a light gradient with an inset hairline and the same grain.

**Published (2026-12-15)** via `BRI_CASE_PUBLISHED = true`: indexable, in `sitemap.xml` and `public/llms.txt`, linked from the
home BRI card (`BRI_CASE_LINKED`) and from the home JSON-LD. To pull it back to unlisted set the flag to `false`
(`noindex`, out of the sitemap, card unlinked in Production) and delete its llms.txt section (by hand).

Photos: the owner's four, cropped square (320 and 480 px, AVIF + WebP) with Pillow; OG image 1200×630 JPEG.
Never name participants, never draw BRI/BINUS/Apple logos on the page, no scores (handoff rules).

## GEMASTIK case study (`/mentoring/gemastik`)

Second case study, same language as BRI (copy verbatim, restrained, one aurora card per idea). **Published
(2026-12-15)** via `GEMASTIK_CASE_PUBLISHED = true` in `lib/gemastik-case-study.ts`: indexable, in `sitemap.xml` (with its five
photos) and `public/llms.txt`, linked from the home GEMASTIK card (`GEMASTIK_CASE_LINKED`) and the home JSON-LD. To pull it
back set the flag to `false` (noindex, out of the sitemap, card unlinked in Production) and delete its llms.txt section.

| Piece | File |
| --- | --- |
| Page, metadata | `app/mentoring/gemastik/page.tsx`, styles `app/mentoring/gemastik/gemastik.css` (on top of the shared `app/mentoring/case-study.css`) |
| Copy (verbatim) and flags | `lib/gemastik-case-study.ts`: `gemastikCase`, `GEMASTIK_CASE_PATH`, `GEMASTIK_CASE_OG_IMAGE`, `GEMASTIK_CASE_PUBLISHED`, `GEMASTIK_CASE_LINKED` |
| Polaroids | the same `PolaroidBoard` as BRI, with five portrait (3:4) collages (`gemastikPhotos`, `CasePhoto.ratio`; the board takes a `sizes` prop and writes `data-count`), same frame and width as BRI's (168px, 132px on phones, 148px / 116px picture, 40px / 32px lower border; only the picture is taller), two staggered rows (phones: 2, 2, 1) in `.cs-photos`, and a `figcaption` under them (`GEMASTIK_PHOTOS_CAPTION`). Files: `gemastik-<what it shows>-portrait-320\|480.avif\|webp` in `public/assets/mentoring/`, no person or team name in a file name or alt text |
| Illustrations | none (2026-12-21: `gemastik-illustrations.tsx` deleted; the night curve and the free/paid scenes repeated what the cards say). The page's one lit card is the jury card; "The catch", the questions and the result bar are `frost` |
| Teaching blocks | `components/case-study/teaching-blocks.tsx`: `Lane` (team vs me per week + highlighted result bar), `JuryConverge`, `StrongShaky`, `AgendaRows` (bar width from `data-min`, no style attribute), `QuestionRows`, `PairRows` (question→answer, concern→answer; stack on phones with the arrow turned down), `PullQuote`, `TwoCards` (optional `art` per card, unused on GEMASTIK). Also: the jurors' voices run into the question through a blue curve (`.cs-jury-lines`, phones: an arrow), the weeks sit on a rail (`data-live` marks the two sessions), the hour is one strip of five segments over the agenda rows (`.cs-hour`; the rows carry no bars of their own, the strip is the one picture of the minutes) |
| OG image | `public/assets/mentoring/gemastik-lantern-og-1200x630.jpg`: the story's lantern at 2 a.m. (Inter, grain, aurora corner), rendered in headless Chrome; the page itself no longer shows the lantern |

Rules: the mentor's voice ("Me", answers, shaky) is ringed in ink (`--cs-ring`); Apple blue is only the longest
agenda block, the first fix, the quote's rule, "worth paying for" and the answer pills; one green check (strong list).
Confidentiality (package): no team/advisor/team-name, no jury quotes (paraphrases), no payment or fee talk, no exact
scores, no legal conclusions, no new claims.

## Samsung Solve for Tomorrow case study (`/mentoring/samsung-solve-for-tomorrow`)

Third case study, same language as the other two, with its own palette. Built unlisted (`SAMSUNG_CASE_PUBLISHED = false` in `lib/samsung-case-study.ts`; the flag, `SAMSUNG_CASE_LINKED` and `SAMSUNG_CASE_PUBLISHED_ON` work like the others).

| Piece | File |
| --- | --- |
| Page, metadata | `app/mentoring/samsung-solve-for-tomorrow/page.tsx`, styles `samsung.css` (on top of `app/mentoring/case-study.css` and `app/mentoring/teaching.css`, the CSS the two teaching pages share: ring, three-stat strip, lane, pair and question rows, `.cs-two`, the polaroid board layout (`.cs-photos`, `data-shape` portrait or square) and the wide art panel) |
| Copy (verbatim), photos and flags | `lib/samsung-case-study.ts` (`samsungCase`, `samsungPhotos`, `SAMSUNG_PHOTOS_CAPTION`) |
| Top | `PolaroidBoard` with five square collages (BRI's polaroid, 168px, two staggered rows; phones 2, 2, 1), caption under them. Files `samsung-solve-for-tomorrow-cubots-<what it shows>-square-320\|480.avif\|webp`, no person, school or team name in a file name or alt text; the carousel arrows and dots of the source screenshots are cropped off |
| Palette | green (`--green`, text `--green-text` #1f7a37) = CUbots and what the team built, blue = the mentor's questions, ink ring (`--cs-ring`) = the mentor. `data-tone="tint"` washes a card in its `data-hue` (8% tint, 1.5px ring, solid tile). No aurora card on this page by the owner's choice; the one lit thing is third place on the podium |
| Pictures | `components/case-study/samsung-illustrations.tsx`: `PlainSurface` and `ProjectedScreen` (the idea cards), `HandedOver` and `AskedBack` (the mentoring cards), `QuestionPath` (the five Design Thinking steps, the first two marked). Flat inline SVG with the shared `il-*` classes; the touch ripple and the dot that runs round the question loop move (the dot only where `offset-path` exists), off for reduced motion. A `Shift` side takes `art` in place of its icon tile |
| Blocks | `teaching-blocks.tsx`: `DesignThinking` (5 small cards; phones 2 across, the fifth full width), `EffectTiles` (3 cards), `Podium` (2nd, 1st, 3rd; 3rd is solid green with a medal, name above it; blocks rise as they scroll into view where `animation-timeline: view()` exists), plus `Lane` (`finalTone`), `QuestionRows`, `PairRows` (`tags` + `strongLeft`), `TwoCards` (`second="ring"\|"strong"\|"tint"`). `blocks.tsx`: `Steps` `arrows={false}`, `Shift` `tone`/`hue`/`art` |
| OG image | `public/assets/mentoring/samsung-solve-for-tomorrow-cubots-why-og-1200x630.jpg` (the package's picture) |

Package rules kept: no student, school or team names in the copy, no testimonial, "we discussed", never "international", no claim that the author assessed proposals, no new claims. The photos are the owner's choice and show faces of children (see STATUS).

## Mentee testimonials ("In their words", Samsung and GEMASTIK pages)

`components/case-study/voices.tsx` (server): `Voices` shows the real screenshot of the message on a flat hairline card with the
blue quote tile and who and role under it (no source line). `shot` (`VoiceShot`: `file`, two `widths`, size, `alt` that spells out the message)
points at `public/assets/mentoring/<file>-<w>.avif|webp` (1x and 2x, lazy). Without `quotes` the screenshot stands alone,
centered (Samsung: the Instagram bubble, cropped; no avatar, no handles). With `quotes` (the English of what is written in
Indonesian) the card is split: tile, "In English" and the quotes with first names on the left, the screenshot on the right
(framed like the home cards: radius, hairline, layered shadow; columns 1fr / 1.2fr), names pinned to the last line; phones
stack it. Styles `.cs-voice*` in `app/mentoring/case-study.css`. Placed after the outcome and before "What I'd keep". Data
next to each page's copy: `samsungVoice` (`lib/samsung-case-study.ts`) and `gemastikVoices` (`lib/gemastik-case-study.ts`).
`CaseJsonLd` takes `reviews` (Article `review`: `Review` with `reviewBody` and an author; the Samsung author is the team, an
`Organization`); `public/llms.txt` repeats one line per page. To crop a new screenshot: Pillow, then AVIF q60 and WebP q84.

## Full screen on phones (viewport and safe areas)

`app/layout.tsx` exports `viewport` (`viewport-fit=cover`, `themeColor` `#ffffff`, `colorScheme` light). `globals.css`: `html` white with `text-size-adjust: 100%`; `body` pads itself with `env(safe-area-inset-*)` and has `min-height: 100dvh` (after a `100vh` fallback); `.edge-fade.top/.bottom` are taller by the inset; `.work-viewer` pads with `max(its own, inset)`. Any new fixed element that touches a screen edge must add the matching inset, and on touch screens should not touch the edge at all: iOS 26 Safari then treats the strip under its floating toolbar as a surface of its own and the page stops at a hard line above the toolbar. That is why `.edge-fade` and `.pj-progress` are hidden under `(pointer: coarse)`. Nothing fixed can reach behind the clock or the toolbar either: whatever must fill the whole screen there has to be the colour of `html` and `body` (see the night of "The New Year"). The insets are 0 on desktop and in portrait Safari with its toolbars, so only a notch phone in landscape (or a Home Screen app) sees them. Test with Chrome's `Emulation.setSafeAreaInsetsOverride`.

## Selected work (home section, `/work`) and the project pages

From the owner's handoff packages of 2026-12-16 (the section, final design) and 2026-12-17 (the two Farmacare projects and
their pages), and 2026-12-18 (Wine Adore App). Three projects, all `case`, all published; the owner's copy is verbatim (`lib/farmacare-pages.ts`, `lib/wine-adore-pages.ts`).

| Part | Where |
|---|---|
| Data | `lib/work.ts`: `workProjects` (slug, title, `kind` `case`/`ext`, `layout`, `published`, `art`, `featured` 1 to 3, `href`), `publishedWork()`, `featuredWork()` (the home section shows when three are featured), `WORK_SIZES` (the cover's `sizes` for a wide and a half card), picture helpers. A `case` project stays unpublished until its page exists |
| Card | `components/work/work-card.tsx` (server), styles `.work-grid`, `.work-card*`, `.work-all` in `globals.css`. The whole cover on top (16:9, never cropped), a frosted, noisy melt (6:1, so its height follows the card's width) in which the cover's own lower edge blurs more and more and is lost in white along a wavy line (no straight seam, no mask), then the title and a round ink arrow (Apple blue on hover). No sentence on the home and /work cards (owner's call; the package had one). At rest only a gray hairline; on hover it rises 4px with the soft shadow of the case studies' "More mentoring stories" cards. The glass pill says "See details" (a project's `cursorText` overrides it: "Visit website" and "Visit the Google Play Store" on the `ext` cards of chapter 3). An optional `note` adds one line under the title: used only by the framework card on the locked Design System page. **Impact strip** (`project.impact`, `data-impact` on the card): the card is a soft Apple gray (`#f5f5f7`) and `.work-copy` is the white face with 28px lower corners and a 6% hairline under it (downward only: a line on top would show over the frost), so the card's own radius shows the gray below and in the corners; `.work-impact` (13px, `<b>` figure ink 600, rest `--color-ink-soft`, two lines at most) is as tall as its text with 12px above and below and 16px at the sides (44px for one line, 64px for two); a card stretched by a taller neighbor centers its title row in the white (`align-content: center`, `padding-top` 8px: measured on pixels, the frost is still fading in the copy's first 12px), so its text starts on the title's left edge. The outer hairline `::after` runs round the whole card. The strip is inside the one link; keep the two cards of a row to the same number of strip lines, so their strips line up |
| Home | `app/page.tsx`: `<section id="selected-work">` between Communities and Experiments (the package said after Organizations; the owner moved it): four half cards, two by two (Design System and OCR, then Wine Adore and Alterstay; 16px gap, equal height: the grid stretches both cells, `.work-card` fills its cell; the Design System was a wide card until Alterstay), "See all work" |
| /work | `app/work/page.tsx`, `work.css`: back button, H1, lede, then one `<section>` per chapter of `WORK_SECTIONS` (`lib/work.ts`; eyebrow 13px, H2 24px, 15px description; skipped when empty) over its cards (all half width with 16:9 covers, two a row, 24px gap; the DS has no 16:10 cover), closing card ("Get in touch" is a `mailto:`), footer |
| Back button | `components/work/back-button.tsx` (client, glass circle, icon only): `href`, `label` ("Back to <label>" for screen readers and the pill), `history` (when the visitor came from this site, go back one step; otherwise follow `href`: used on the open and framework pages) |
| Image viewer | `components/work/image-viewer.tsx` + `.css` (client): a native `<dialog>` (focus trap, Escape, inert page). The expand button of a figure (`data-work-image="<page slug>"`, `data-image-n`) opens it at that figure; `?project=&image=` follows the visitor (replaceState), is read on load (`viewerStart`) and removed on close; arrows, buttons, 40px swipe; focus returns to the button. Pinch zoom of the browser works on the image |
| Cover pictures | `public/assets/work/<art>-cover-16x9-{480,960,1920}` + `-frost-fluid-16x9` (`.avif` + `.webp`) by `docs/tools/bake-work-cards.py <folder> <stem>...` from `<stem>-cover-16x9.*` (and `<stem>-cover-16x10.*` for a half tile on /work; both exported, never one cropped from the other). The frost is 960x160: its first 88 rows are the cover's own last rows (blurred progressively), the rest a mirror of them with objects painted out by `calm()` (the OCR phone's dark bezel), then white along a wavy line with grain only where the glass is half white. In the page, `.work-frost` has `margin-top: -9.1667%` (88/960 of the card's width), so its first row lies exactly on the cover's row: no seam and no mask (`--frost-only` re-bakes only frosts, from the served covers; a changed frost needs a new name) |
| SEO | `WorkJsonLd` (CollectionPage + ItemList + breadcrumb) on /work; sitemap lists /work, the five project pages and the framework page (since 2026-12-20, owner's call; not the password-protected page); `public/llms.txt` has a "Selected work" section; every shared link shows the same 1200x630 picture (`OG_IMAGE` in `lib/site.ts`, file in `public/assets/og/`, owner's choice 2026-12-19; `og:image`, `twitter:image` and `summary_large_image` come from the root layout, `projectMetadata`, and the `/work`, slides and mentoring pages, which all read that one constant). The mentoring and deck pages keep their own `*-og-1200x630.jpg` only as the `image` of their JSON-LD |

### Project pages (`/work/farmacare-ocr`, `/work/wine-adore-app`, `/work/farmacare-design-system`, `.../open`, `.../framework`)

| Part | Where |
|---|---|
| Routes | `farmacare-ocr`: open to all. `farmacare-design-system`: the public locked brief (about a minute) with the access card and a card to the framework. `.../open`: the full story, **server-rendered only with a valid access cookie** (else redirect to the brief, `#access`), `noindex, nofollow`, `Cache-Control: private, no-store` (`next.config.ts`), no JSON-LD, not in the sitemap. `.../framework`: "From style guide to AI teammate", public, **unlisted** (no card on Home or /work, not in the sitemap, linked from the brief (its card and the access card); no `noindex` until the owner decides) |
| Copy and pictures | `lib/farmacare-pages.ts`: every string (verbatim from the package) and every picture (`Pic`: file, size, caption or alt). A figure's caption is its alt text and its caption in the viewer; a figure without caption has an `alt` that describes it. Covers on cards use `alt=""` |
| Wine Adore App | `app/work/wine-adore-app/page.tsx`, copy and pictures in `lib/wine-adore-pages.ts` (verbatim from the package; only the three decision pictures' alt texts are new). Same parts as the OCR page, plus: `GlanceRow` with three items (`data-cols="3"` gives three columns; on phones the first item takes the row), `StoreLinks` (`components/project/store-links.tsx`, server: the closing card `.pj-live`, built like a work card: the project's cover (`.work-cover`) melting into white through the fluid frost (`.work-frost`), the section's H2 centered on the melt's last 12px, the two **official badges** (Apple's black SVG and Google's PNG, `public/assets/badges/`, both 56px high (48px on phones), a centered pair 24px apart with no boxes, never recolored or redrawn; follow Apple's and Google's badge rules if they change), and `.pj-site`, a light pill with Wine Adore's SVG wordmark, a hairline, "Visit wineadore.com" and the round ink arrow (blue on hover; on phones a full-width tile with the label under the wordmark); same hairline and gentle shadow as the work cards; every link opens in a new tab with `rel="noopener noreferrer"` and the outbound event, host only) and the note (`.pj-note`, an `<aside>` with its own H2: flat `#f6f5f2`, hairline `#ebe9e4`, 20px corners, speaks as the team). The Wine Adore rose lives only inside the pictures; the chrome stays ink, white and warm grays |
| Alterstay Web App | `app/work/alterstay-web-app/page.tsx`, copy and pictures in `lib/alterstay-pages.ts` (verbatim from the owner's handoff of 2026-12-20; the only claims are his four: a cross-functional team in under two months, market entry in under seven, $1.5M USD *gross* income, 15,000+ new web visitors; illustrator credit always "Andri Nur (anuroe) Oesman", text only). Same case-study parts as the Wine Adore page, plus: `Stats tone="tiles"` (`.pj-stats[data-tone="tiles"]`: the four results as two-by-two white tiles with the gray hairline and the Mentoring cards' noise rising from the lower edge, no shadow at rest, one column on phones), `Cols` twice (three things I set up; search, choose, book), and `SiteVisit` (`components/project/site-visit.tsx`: the closing card of a project that lives on a website, the `.pj-live` recipe of `StoreLinks` (cover melting through the fluid frost, same hairline and shadow) with only the light pill "Visit alter-stay.com" and the round ink arrow, centered between the melt and the lower edge, new tab, `rel="noopener noreferrer"`, outbound event). Figures are the 644px column like every page (the handoff's 912px was not used: the owner's rule is one width). Pictures `public/assets/work/alterstay-web-app-*` (baked with `bake-project-images.py`; names say what they show) and the card covers (`bake-work-cards.py`, stem `alterstay-web-app`, 16:9). Read next: Wine Adore |
| INSPIX Technologies Web App | `app/work/inspix-technologies-web-app/page.tsx`, copy and pictures in `lib/inspix-pages.ts` (verbatim from the owner's handoff of 2026-12-21; the only claims are his: Co-Founder and Chief Design Officer, the Rookie Innovator Challenge, the support of Kemenperin RI, Bank Indonesia and the Bali Creative Industry Centre, his role and research; no metrics; illustration credit text only: Pixel True, ThreeDee and Meraki Studio). Chapter 2 of /work ("Where it all began"); it is **not** on the home page (owner's call: the wireframe's five-card home was only a reference). Same parts as Alterstay, plus `Recognition` (`components/project/recognition.tsx`, `.pj-recognition`, built like the work cards: a white face with 28px corners, the Mentoring noise rising from its lower edge, a "Winner" pill, the award at 32px with -0.04em, the organisers, and under it, tucked into the same radius, a `#f5f5f7` extension with the line of support; the card has the gentle card shadow and a 10% hairline; nothing clips it so the tooltips can rise) whose logos are the home page's own `OrgLogos` (`.trusted-logos.pj-recognition-logos`: gray at 80% at rest here (55% on the home page: these sit on the card's grain), color on hover, the same speech-bubble tooltip with the site's favicon, name and host; links https://www.kemenperin.go.id/ and https://bdidenpasar.kemenperin.go.id/; favicon `public/assets/favicons/kemenperin-mark.webp` for both, 60px, the ministry's mark cut from the vector logo (the sites only have 16 and 24px); the marks are `public/assets/work/kemenperin-ri-logo.webp` and `bdi-denpasar-logo.webp`, the owner's crops cleaned up: cut tight, white turned to transparency, both 44px high so they weigh the same, the row pulled back 8px so the first mark starts on the text's left edge), `SiteVisit` with `cursorText` ("View on Behance"). The hero and the card cover are the owner's illustration of 2026-12-21 (three INSPAIRE screens on a purple field, 16:9). `Figure` now writes the 1920 candidate in its srcset only when the export is at least 1920px wide (the landing-page screenshots are 1440px; the baker never upscales). Keys in the API screens are blurred in the pictures: never swap in an unblurred file. Pictures `public/assets/work/inspix-technologies-web-app-*`, logos `kemenperin-ri-logo.png` and `bdi-denpasar-logo.png`. Read next: Alterstay |
| BASRA Mobile App | `app/work/basra-mobile-app/page.tsx`, copy and pictures in `lib/basra-pages.ts` (verbatim from the owner's handoff of 2026-12-22; no result numbers, the figures are the proposal's; the prototype link is omitted until it exists), page-specific parts in `components/project/basra-blocks.tsx` (server components) and `basra.css`. Chapter 2 of /work, not on the home. The hero is the owner's picture of the home screen over a watercolour (a plain `Figure`, first in the viewer; the card cover is a different picture, the three phones on the blue-and-yellow waves, 16:9, baked by `bake-work-cards.py`). "See it in motion" is `ProjectVideo` (`components/project/video.tsx`, `.pj-video`: a self-hosted MP4 in the 20px frame with the caption under it, `preload="none"` and a 960px WebP poster, so nothing but the poster loads; the file is the owner's 30 s video re-encoded to 720p H.264 + AAC at about 2.2 Mbps with ffmpeg, 3.7 MB; `default-src 'self'` covers it; no captions track yet). There is no Figma section. Parts: `Barriers` (hairline rows), `Flow` (six step cards in a 3 x 2 grid with the Mentoring noise; on phones a native scroll-snap scroller), `Indicators`, `Groups` (chips per chapter), `Chapter` (the five app pictures, in the viewer), `System` (the design-system card: `Swatches` of 14 colours from `data-token` vars because the CSP forbids inline style, the Georama type specimen, radii and shadow, live `Controls` that are `aria-hidden` with captions, and six `Patterns` cropped from the screens). `Stats` has `tone="rows"` here (one row per figure, the number in a 208px column). Georama is self-hosted (`public/assets/fonts/georama-{400,500,600,700}.woff2`, SIL OFL) and loaded only by `basra.css`. Pictures `public/assets/work/basra-mobile-app-*` (about 2.6 MB in all). Read next: INSPIX |
| FinStar Mobile App | `app/work/finstar-mobile-app/page.tsx`, copy and pictures in `lib/finstar-pages.ts` (verbatim from the owner's handoff; the only numbers are his 4.9 / 5 and the team's secondary research; no Figma links), page-specific parts in `components/project/finstar-blocks.tsx` (server components) and `finstar.css`. Chapter 2 of /work, not on the home. Hero: a plain `Figure` (first in the viewer, then the five chapters). "See it in motion" is BASRA's `ProjectVideo` (`public/assets/work/finstar-mobile-app-presentation-video-720p.mp4`, 1.7 MB, remuxed with `+faststart`, poster `...-poster-960.webp`). Parts: `Thread` (twelve tiles, four across, two on phones; Phase 02 is the one dark tile), `Board` (the FigJam boards: a `#f5f5f7` card with label, title, one line), `Panels` (white panels of stickies; `scroll` makes them a sideways scroller on phones, the 2 x 2 SWOT stacks instead), `Persona` (white card with the Mentoring noise), `Compare` (a real table in a white panel; on phones the panel scrolls sideways), `Questions` (six cards: phone, question, feature chip with a magenta dot, line; a 3 x 2 grid whose cards share rows through `subgrid`, a native scroll-snap scroller on phones), `Chapter` (now shared, `components/project/atlas.tsx`), `System` (a thin wrapper over the shared `Atlas`, `Band` and `Tiles`: one design-system card: `Foundations` draws each colour ladder as one SVG whose `fill` attributes carry the hex, which the CSP allows, plus the neutral scale; then Atoms, Molecules, Organisms and Pages as image stages, three across, sideways on phones). The stickies' pastels (`--s` by `data-tone`) are the team's own; everything else is the neutral chrome. `Stats` rows take a `long` flag for a phrase figure ("Epic Comeback") so it fits the 208px column. Pictures `public/assets/work/finstar-mobile-app-*` (about 2.1 MB; the gallery stages are 414px, the phones 236 and 472). Read next: BASRA |
| SIPETA | `app/work/sipeta/page.tsx`, copy and pictures in `lib/sipeta-pages.ts` (verbatim from the owner's handoff; no placement or year of the win, no demo accuracy values, no Figma link), page-specific parts in `components/project/sipeta-blocks.tsx` (server components) and `sipeta.css`. Chapter 2 of /work, not on the home. Hero: a plain `Figure` (first in the viewer, then the five chapters). Shared with FinStar in `components/project/atlas.tsx` and `atlas.css`: `Chapter` (label, title, text, picture), `Atlas` (the white design-system card with the Mentoring noise), `Band` (title, line, content) and `Tiles` (three image stages with a title and a line; a native scroll-snap scroller on phones). Parts: `Journey` (five phones in a 5-column grid with a green arrow between neighbours, an `aria-hidden` SVG; on phones a scroller whose items are 148px), `Palette` (the eight colours in three rows, widths by flex-grow from `data-g` and colours from `data-hex` because the CSP forbids inline style; rows 64/44/40px, 56/40/36 on phones). Pictures `public/assets/work/sipeta-*`. Read next: FinStar |
| Beyond the Match: Live Events and Podcasts on Vidio | `app/work/vidio-live-events-and-podcasts/page.tsx`, copy and pictures in `lib/vidio-pages.ts` (verbatim from the owner's handoff `Beyond-the-Match.zip`; the only numbers are his: 86 screens, 43 in Light and 43 in Night, 3 formats, 13 questions to 3 people, "3 of 3", about $78 billion in 2019; no result, launch, team size or Figma link; never says Vidio built or adopted it), page-specific parts in `components/project/vidio-blocks.tsx` (server components) and `vidio.css`. Chapter 2 of /work, not on the home; the fifth card, half width like the others (it sits alone in the last row). Reuses the shared atlas parts (`Chapter`, `Atlas`, `Band`) and `Stats` rows. The hero is the owner's image, a plain `Figure` (first in the viewer, then the seven chapters, then Light and Night). New parts: `Findings` (five rows with a gray "3 of 3" pill and one red dot for each of the three people, hairlines between; stacked on phones), `Flow` (four screens in a row with a red arrow in each gap, 143px each, a scroller of 152px items on phones), `Swatches` (the 13 colours as a treemap: three rows, widths by `data-g`, colours by `data-hex`, the hex and its job as real text, white or ink text chosen for 4.5:1; on phones it wraps 2 + 2, 2 + 2, 3 + 2 so every hex stays whole), `Stages` (the design-system stages of one band: the square-ish ones two across in gray tiles with a white stage, a sideways scroller on phones; a wide crop takes a whole row, and on phones it keeps half its export's width and scrolls inside its own tile, `data-scroll`). Pictures `public/assets/work/vidio-*` (about 4 MB; stages baked at 480, 760 and 1128, strips never upscaled). Card cover: a 16:9 crop of the original hero, baked by `bake-work-cards.py`. Read next: SIPETA |
| Parts | `components/project/`: `ProjectPage` (edge fades, reading-progress line in scroll-driven CSS with no script, back button, eyebrow, H1, lede, at-a-glance row, footer), `blocks.tsx` (`Section`, `Col`/`Wide`, `Stats`, `Rows`, `Cols`, `Numeral` drawn by CSS so it is no text for contrast checks), `Figure` (picture AVIF/WebP at 960 and 1920 wide, then one row under it: the caption centered between two equal 32px columns and in the right one the round expand button that opens the viewer; with no caption the button is centered; nothing sits over the picture), `ReadNext` (a `WorkCard`, no sentence), `Testimonials`, `AccessGate` (client), `ProjectJsonLd`, `projectMetadata`. Styles `project.css`: one 644px column (`.pj-col` and `.pj-wide` are the same width), decisions stack (numeral, title, text, picture), 4px scale (line heights too), neutral (ink, white, warm grays; the only color is inside the pictures), figures take the gentle site shadow instead of the package's heavier one, the sub lines are `#767676` (4.5:1) instead of the site's `#9a9a9a` |
| Pictures | `docs/tools/bake-project-images.py <folder> <out> <stem>=<name>...`: `<name>-{960,1920}.{avif,webp}` and `<name>-full.webp` (what the viewer opens). Public ones in `public/assets/work/`; the ones of the open page in `private/work/` (NOT served by URL) |
| The gate | `lib/ds-access.ts`, `lib/rate-limit.ts`, `app/work/farmacare-design-system/unlock/route.ts`. The password is never in the repo or the bundle: only its scrypt hash, in the host's environment as `DS_PASSWORD_HASH` (make it with `docs/tools/hash-password.mjs`, reading the password from standard input). `POST .../unlock` checks it on the server with `timingSafeEqual`, rate-limits by address (5 wrong tries per 10 minutes, then the same calm refusal; in memory per serverless instance, so a hard limit needs a shared store), and sets `ds_access` (signed with a key derived from the hash, `HttpOnly`, `Secure`, `SameSite=Lax`, 7 days, path `/work/farmacare-design-system`; changing the password signs everybody out). Every refusal looks the same. The pictures of the open page are sent by `.../open/img/[file]/route.ts` only with the cookie (`private, max-age=3600`); `outputFileTracingIncludes` in `next.config.ts` ships `private/work/` with that function |
| Access card | `AccessGate` (client): a card with a lock, "Password protected", one line ("Enter the password you received to open the live system."), the password field with a show/hide eye (long passwords with symbols are easy to mistype), the "Unlock" pill, and a calm error under the field (no counter or lockout). No request form, no mailto, no email service (`RESEND_API_KEY` is not needed). Above the framework card sits the bridge `.pj-bridge` ("No password? Read the story behind it." with a small down arrow), so the reading flows from the password card into the open case study; the section line above says the live system is shared with a password and how it was built is open to everyone (`DS_LOCKED.deeper` in `lib/farmacare-pages.ts`) |
| When it locks again | Only the owner decides: visitors have no lock button. The cookie lives `DS_COOKIE_DAYS` (7) days from the unlock, fixed and not renewed by visits; it is signed, `HttpOnly`, `Secure`, `SameSite=Lax`, path-scoped. To lock everybody at once the owner changes `DS_PASSWORD_HASH` in Vercel (the cookie key comes from it); to change the length, edit the constant |
| Testimonials | Two screenshots of real people's messages (a third, a LinkedIn message from Underdogs Indonesia, was removed on the owner's request on 2026-12-21). Shown (owner confirmed on 2026-12-17 that all of them agreed); `SHOW_TESTIMONIALS` in `lib/farmacare-pages.ts` hides them again, and their baked files are in `public/assets/work/` (they carry real people's names and photos: remove them with the flag if consent is ever withdrawn). To rebuild them: bake with `bake-project-images.py <folder> public/assets/work tst_blueprint_story=testimonial-the-autonomous-blueprint-instagram-story tst_underdogs_chat=testimonial-underdogs-indonesia-live-chat`, then `python3 docs/tools/bake-said-frost.py` (the frosted foot of each card, `<file>-frost-fluid.{avif,webp}`). The section is a panel (`.pj-said-section`: hairline, 28px corners, the site's grain rising from its foot as in the closing card, a big ink quotation mark drawn by CSS above the title), the cards float on it with the gentle shadow. Under each screenshot sits the work cards' fluid, noisy melt (the picture's lower edge carried down and lost in white along a wavy line; 48px high, below the picture, never over it, so the last lines of a screenshot stay readable) and the caption starts on its last 12px. Layout (`.pj-said`): each picture whole at its own ratio, never cropped or letterboxed; the two portrait ones share a row in columns of `0.68fr 0.79fr` (their ratios), which makes them exactly as tall (change those two numbers if a picture changes); the wide one runs under them; checked with the real files at 1280 and 390 |

## Wall of testimonials (home section, after Slide decks)

`components/testimonial-wall.tsx` (server) + data `lib/testimonials.ts` (`testimonials()`, `sizeOf()`, `shapeOf()`, `SHOW_RECOMMENDATIONS`) + styles `.voice*`, `.marquee-voices` in `app/globals.css`. Cards drifting sideways like the poster strip: it is a `.marquee` (two identical sets, the second `aria-hidden` and `inert`; `MarqueeDrive` at 28px/s slowing to a stop under a mouse pointer or keyboard focus (never a sticky touch hover; a touch holds it while the finger is down and 2.8s after); the soft ends `StripFade`), with `--marquee-s` (the no-script fallback) set to the set's width over 28, `--fade` 56px (40px on phones; the posters' is 112px, too much for cards 300 to 460px wide) and `--voice-h` (432px; 592px on phones, measured against the longest text so nothing clips: re-measure after changing a text or a width, with the check in STATUS). Nothing is a link and there is no navigation. A card is a `figure.voice`, one height, none cropped, with one long, low, very soft shadow that fits in the room the strip leaves (32px above the cards, 48px below). The foot (`.voice-foot`) is the same in every card (hairline, 12px, two lines, a face when there is one; `--voice-foot` is its content height, 40px, 60px on phones where a role may take two lines), and the words, the hairline and the face share one left edge. **Shot** (`data-kind="shot"`, `data-shape` portrait or wide): the screenshot whole on a warm-gray matte (`.voice-mat`) with its own soft shadow, and under it who and what (`.voice-foot[data-bare]`, with no label for the source); width by shape. **Text** (`data-kind="text"`, `data-size` l, m or xl by length (l, up to 300 characters: 20px, 400px wide; m: 16px, 460px; xl, over 600 characters: 16px, 540px; two type sizes only)): `blockquote.voice-text` (a big ink quotation mark in `::before`, drawn by CSS, no text; one `<p>` per line as written) and `figcaption.voice-foot` (the writer's 40px face, name and role; the five typed cards are the four LinkedIn recommendations and Kania's LinkedIn message, whose photo is cropped from its screenshot); the grain of the closing cards blooms from the foot; width and type size follow the length. The images are not lazy (the strip's transform would hide them from the browser's lazy loading, as with the posters) and load at low priority. The words are typed from the messages and the recommendations, word for word (see STATUS for what is typed from where and the two truncated recommendations). To add a card: add a `Testimonial` to `lib/testimonials.ts` and put it in `testimonials()`. The screenshots of the Farmacare talks stay on the framework page too (`.pj-said`, melt `<file>-frost-fluid` from `docs/tools/bake-said-frost.py`).

## Slide decks (home section and `/slides/<slug>`)

Two decks from the owner's package, newest first. (The decks' cards are the work cards since 2026-12-18.) Copy and per-slide alt text are final (`lib/slide-decks.ts`: `slideDecks`, `SlideDeck`, path helpers `deckPath`, `deckCover`, `deckCard`, `deckOg`, `deckPdf`, `slideImage`, `slideThumb`; files in `public/assets/slides/<slug>/<slug>-…`). Add a deck: add its entry and its files, then bake its card (`python3 docs/tools/bake-deck-cards.py <slug>`); home, pages, sitemap and JSON-LD read the list (`public/llms.txt` is by hand).

| Piece | File |
| --- | --- |
| `DeckCard` | `components/slide-decks/deck-card.tsx`: the work card (`.work-card`, `.work-cover`, `.work-frost`, `.work-copy`, `.work-note`, `.work-button` in `globals.css`; home and "Read next" share it, inside a `.work-grid` with `<li data-size="half">`). The whole first slide on top (16:9, never cropped), the fluid melt under it (`data-over="0"`: it starts under the slide, because a slide's last row holds its date and logos), the title and the round ink arrow on one row, the sentence 4px under the title, gray hairline, the work cards' shadow. Files `public/assets/slides/<slug>/<slug>-cover-16x9-{480,960}` and `-frost-fluid-16x9` (`.avif` + `.webp`), baked with `bake-work-cards.py --no-upscale --over 0 --out <that folder> <folder with <slug>-cover-16x9.*> <slug>`. Hover/focus: rises, arrow turns `--color-link`, and so does every ink button (`.story-button`, `.deck-btn[data-tone="ink"]`, `.work-button`): keep them in step. One link; the picture has `alt=""` because the link text names it. No aurora and no dark boxes by the owner's review: keep this look quiet |
| Page | `app/slides/[slug]/page.tsx` (server; metadata, canonical without `?slide`, OG image 1200x630, `GlassBar` back to `/#slide-decks`, hero, viewer, LinkedIn and PDF links, About card, text version, Read next, footer), CSS `app/slides/slides.css` on top of `app/mentoring/case-study.css` |
| `SlideViewer` (client) | `components/slide-decks/slide-viewer.tsx`: see STATUS 2026-12-16 for behavior. Glass: the two arrows in the control row (`Plate`, `data-glass` on the wrapper); nothing is ever laid over the slide. Same 644px column as the text (no breakout) |
| `OrgText` (client) | `components/slide-decks/org-text.tsx`: an organization named inside a sentence, a link with the logo wall's tooltip (`.org-link.org-text`, `.org-tip*`); on hover/focus the script sets `--tip-shift` so the bubble stays inside `[data-tip-bounds]` (the caret keeps pointing at the word). Links and favicons: `deckOrgs` in `lib/slide-decks.ts` (no entry = plain text; all six organizations of the two decks have one) |
| Text version | `<details class="deck-text">` under the About card: a bordered card with a tile and chevron, the slides' alt texts as numbered rows |
| `DeckJsonLd` | `components/slide-decks/deck-json-ld.tsx` |

Rules: no `style=""` (progress is a native `<progress>`), no global key handler, no slide totals in the card copy.

## SEO / GEO map

- Per page: `metadata` (title, description, canonical, robots, OG/Twitter) + JSON-LD component + sitemap entry (with
  images) + `public/llms.txt` line (hand-written). Layout metadata is shallow-merged: a page that sets `openGraph`
  must set all of it.
- Sitemap dates are the days the words of a page last changed, `lib/last-changed.json`: after a change of content run
  `node docs/tools/last-changed.mjs` and commit it (a new page: add its files there). Never the day of the deploy.
- `app/robots.ts`, `app/sitemap.ts`, `public/llms.txt`, `public/google…html` (never delete: Search Console).
- Static files: `next.config.ts` sets `Cache-Control` for `/assets/*` (a week + a day of stale-while-revalidate; fonts a year, immutable). Files are not hashed: rename a file (or add `?v=`) when it must change sooner.
- Case studies carry `datePublished` (`*_CASE_PUBLISHED_ON`) in the Article and `article:published_time`.
- New page checklist: one H1, H2 per section, alt text on every picture, canonical, JSON-LD that matches visible
  content, no `noindex` unless intended, Lighthouse desktop 90+/95+/95+/95+.

## Measuring (do this after UI changes)

Tools in `docs/tools/` (Node 22+, local Chrome on macOS; `BASE` and `CHROME` env override). Build and serve first
(`npm run build && npx next start -p 3000`).

- `node docs/tools/scroll-fps.mjs / [warm] [css]` – dropped and half-drawn frames of a fast scroll down and up on the real GPU; the third argument hides a suspect.
- `node docs/tools/follow-fps.mjs` – tooltip, cursor pill and poster caption while the mouse moves.
- `node docs/tools/mailbox-check.mjs` and `new-year-check.mjs` – go through the guest of the season like a visitor and say what does not hold.
- `printf %s "$PW" | node docs/tools/hash-password.mjs` – the `DS_PASSWORD_HASH` value for the Design System gate (see "The gate" above; run it as `read -s PW; ...; unset PW`).
- Contrast of text over a picture or gradient: hide the text (`color: transparent` through `Page.setBypassCSP`),
  screenshot, sample the pixels under each text box, contrast = (1.05)/(L+0.05) against white; ≥ 4.5 small, ≥ 3 large.
- Lighthouse: `npx lighthouse http://localhost:3000/… --preset=desktop`. CI (`lighthouse.yml`, GitHub runner) is the
  number to trust; local numbers swing 100 → 60 with machine load (check `uptime`; kill leftover Chromes with
  `pkill -f "user-data-dir=.*prof-"`). Compare A/B on the same load instead of trusting absolutes.

## Gotchas

- Screenshots: `Page.captureScreenshot` clips are in page coordinates (add `scrollY`); fixed edge fades blur whatever
  sits at the viewport bottom in full-page captures (not a bug).
- Assets are cached for a week: a changed file in `public/assets/` needs a new name (see STATUS Gotchas); the story card pictures are `<image>-cover-240|480`.
- `git rm`/`rm` globs like `*-240.avif` also match `…-cover-240.avif`: name files precisely.
- `AGENTS.md` may be generated by `next dev`: delete it, never commit it.
- Pinning: `@ui-sdk/*` exact versions; `typescript` stays `~6.0`.
