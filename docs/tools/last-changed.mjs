// Writes lib/last-changed.json: the day the words of each page last changed, from the git history of the files that hold
// them. The sitemap tells it to Google, which only heeds dates that are true (a deploy is not a change of every page).
//   node docs/tools/last-changed.mjs      after a commit that changes a page's content, then commit the result
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const project = (slug, words = `${slug.split("-")[0]}-pages`) => [`/work/${slug}`, [`lib/${words}.ts`, `app/work/${slug}/page.tsx`]];
const PAGES = [
  ["/", ["lib/content.ts", "lib/site.ts", "lib/testimonials.ts", "app/page.tsx"]],
  ["/work", ["lib/work.ts", "app/work/page.tsx"]],
  project("farmacare-design-system"),
  project("farmacare-design-system/framework", "farmacare-pages"),
  project("farmacare-ocr"),
  project("wine-adore-app", "wine-adore-pages"),
  project("alterstay-web-app"),
  project("inspix-technologies-web-app"),
  project("basra-mobile-app"),
  project("finstar-mobile-app"),
  project("sipeta"),
  project("vidio-live-events-and-podcasts"),
  ["/mentoring/bri", ["lib/bri-case-study.ts", "app/mentoring/bri/page.tsx"]],
  ["/mentoring/gemastik", ["lib/gemastik-case-study.ts", "app/mentoring/gemastik/page.tsx"]],
  ["/mentoring/samsung-solve-for-tomorrow", ["lib/samsung-case-study.ts", "app/mentoring/samsung-solve-for-tomorrow/page.tsx"]],
  ["/slides/genius-needs-a-brief", ["lib/slide-decks.ts", "app/slides/[slug]/page.tsx"]],
  ["/slides/orchestrating-ai-to-build-products-faster", ["lib/slide-decks.ts", "app/slides/[slug]/page.tsx"]],
];
const dates = PAGES.map(([path, files]) => {
  const day = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files.map((f) => `:(literal)${f}`)], { encoding: "utf8" }).trim();
  if (!day) throw new Error(`no history for ${path}: ${files}`);
  return [path, day];
});
writeFileSync("lib/last-changed.json", `${JSON.stringify(Object.fromEntries(dates), null, 2)}\n`);
console.log(dates.map((d) => d.join("  ")).join("\n"));
