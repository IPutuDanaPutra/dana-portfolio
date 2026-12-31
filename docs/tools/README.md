# Tools

Small scripts that bake pictures and measure the site. They are not part of the build.

- Python scripts need Python 3 with Pillow built with AVIF support. Run them with plain `python3` (not `-I`).
- Node scripts need Node 22 or newer (global `WebSocket` and `fetch`) and Chrome on macOS. `BASE` (default `http://localhost:3000`) and `CHROME` override the target and the browser.
- Measure against a production build (`npm run build && npx next start -p 3000`).
- Leftover headless Chromes slow the machine and make every number noisy. Check `uptime` first and clean up with `pkill -f "user-data-dir=.*prof-"`.

## Bake pictures

Each script's header documents its arguments; this is the index.

| Script                  | Makes                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `bake-project-images.py`| The figures of a case-study page: `-960` and `-1920` in AVIF and WebP, plus `-full.webp`        |
| `bake-work-cards.py`    | The work cards and /work tiles: the cover at several widths plus the baked frost                |
| `bake-story-cards.py`   | The frosted foot of a home-page story card (the hover pictures' crops are in `story-frames/`)     |
| `bake-said-frost.py`    | The frosted melt under each testimonial screenshot on the framework page                       |
| `bake-mailbox.py`       | The mailbox's pictures, from the owner's originals (not in the repo)                           |
| `bake-new-year.py`      | The New Year's pictures, from the owner's originals (not in the repo)                          |
| `bake-postmark.mjs`     | The postmark on the envelope, from `postmark.svg` (its date is in there)                       |

Public pictures go to `public/assets/work/`. Name each one for what it shows, and give a changed picture a new name.

## Measure

| Script            | Measures                                                                          | Run                                              |
| ----------------- | --------------------------------------------------------------------------------- | ------------------------------------------------ |
| `scroll-fps.mjs`  | Dropped and half-drawn frames of a fast scroll down and up, on the real GPU       | `node docs/tools/scroll-fps.mjs / [warm] [css]`  |
| `spill.mjs`       | Text or icons that stick out of their own box, on every page                      | `BASE=... node docs/tools/spill.mjs 390`          |
| `follow-fps.mjs`  | Frame times of the pieces of glass that follow the mouse                          | `node docs/tools/follow-fps.mjs`                 |
| `mailbox-check.mjs` | Whether the mailbox behaves (click, turn, open, close, focus, Escape, reduced motion), fits every size and stands clear of the content | `node docs/tools/mailbox-check.mjs` |
| `last-changed.mjs` | The day each page last changed, for the sitemap (writes `lib/last-changed.json`)  | `node docs/tools/last-changed.mjs`               |
| `new-year-check.mjs` | The same for the hand with the Roman candle and the cat | `node docs/tools/new-year-check.mjs` |
| `webkit-shots.m`  | Pictures of a page in Safari's engine, step by step                               | see its first lines                              |

`cdp.mjs` is the small Chrome DevTools Protocol driver they share.

## Access gate

`hash-password.mjs` prints the `DS_PASSWORD_HASH` value for the password-protected page. The password comes from standard input, never from an argument:

```bash
read -s PW; printf %s "$PW" | node docs/tools/hash-password.mjs; unset PW
```

Put the printed line in the host's environment variables (Vercel, Production, sensitive). Never in a file of the repo. Changing it signs everybody out.
