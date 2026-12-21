# Tools

Small scripts that bake pictures and measure the site. They are not part of the build.

- Python scripts need Python 3 with Pillow built with AVIF support. Run them with plain `python3` (not `-I`).
- Node scripts need Node 22 or newer (global `WebSocket` and `fetch`) and Chrome on macOS. `BASE` (default `http://localhost:3000`) and `CHROME` override the target and the browser.
- Measure against a production build (`npm run build && npx next start -p 3000`): the glass only draws there.
- Leftover headless Chromes slow the machine and make every number noisy. Check `uptime` first and clean up with `pkill -f "user-data-dir=.*prof-"`.

## Bake pictures

Each script's header documents its arguments; this is the index.

| Script                  | Makes                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------- |
| `bake-project-images.py`| The figures of a case-study page: `-960` and `-1920` in AVIF and WebP, plus `-full.webp`        |
| `bake-work-cards.py`    | The work cards and /work tiles: the cover at several widths plus the baked frost                |
| `bake-story-cards.py`   | The frosted foot of a home-page story card                                                     |
| `bake-said-frost.py`    | The frosted melt under each testimonial screenshot on the framework page                       |

Public pictures go to `public/assets/work/`. Name each one for what it shows, and give a changed picture a new name.

## Measure

| Script            | Measures                                                                          | Run                                              |
| ----------------- | --------------------------------------------------------------------------------- | ------------------------------------------------ |
| `scroll-fps.mjs`  | Scroll frame times and CPU per frame (p50, p95 and frames over 20 ms)             | `node docs/tools/scroll-fps.mjs / 1280 [throttle] [warm]` |
| `follow-fps.mjs`  | Frame times of the pieces of glass that follow the mouse                          | `node docs/tools/follow-fps.mjs`                 |
| `sound-level.mjs` | Loudness of the paper sounds, read at the output with an analyser                 | `node docs/tools/sound-level.mjs`                |

`cdp.mjs` is the small Chrome DevTools Protocol driver the three share.

## Access gate

`hash-password.mjs` prints the `DS_PASSWORD_HASH` value for the password-protected page. The password comes from standard input, never from an argument:

```bash
read -s PW; printf %s "$PW" | node docs/tools/hash-password.mjs; unset PW
```

Put the printed line in the host's environment variables (Vercel, Production, sensitive). Never in a file of the repo. Changing it signs everybody out.
