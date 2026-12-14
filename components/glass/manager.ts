import {
  covers,
  currentPage,
  dropPage,
  isStale,
  markStale,
  MARGIN,
  paintPage,
  paintRegion,
} from "./page-picture";
import { setRedraw } from "./redraw";
import { CLEAR_LOOK, GlassRenderer } from "./renderer";

type Instance = { host: HTMLElement; renderer: GlassRenderer; radius: number; size: string };

const instances = new Set<Instance>();
let idle = 0;
let frame = 0;
let scrolling = 0;

const later = (fn: () => void) =>
  "requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 60);

// A picture that keeps reporting itself stale (an image that never finishes loading) must not repaint
// forever: at most this many repaints from such reports in a window.
const STALE_BUDGET = 4;
const STALE_WINDOW = 10_000;
let staleStamps: number[] = [];

/** `onStale` of the painter: the page is painted again soon, but not endlessly. */
function stale() {
  const now = performance.now();
  staleStamps = staleStamps.filter((t) => now - t < STALE_WINDOW);
  if (staleStamps.length >= STALE_BUDGET) return;
  staleStamps.push(now);
  repaintLater();
}

function repaintLater() {
  markStale();
  cancelIdle();
  idle = later(() => {
    idle = 0;
    if (instances.size) {
      paintPage(stale, redrawAll);
      redrawAll();
      warmLater();
    }
  }) as number;
}

function cancelIdle() {
  if (!idle) return;
  if ("cancelIdleCallback" in window) cancelIdleCallback(idle);
  else clearTimeout(idle);
  idle = 0;
}

function visible(host: HTMLElement) {
  if (!host.isConnected || !host.offsetWidth || getComputedStyle(host).visibility === "hidden")
    return false;
  const { top, bottom } = host.getBoundingClientRect(); // a glass that stays on the page is not drawn off screen
  return bottom > 0 && top < innerHeight;
}

function draw(instance: Instance) {
  const { host, renderer } = instance;
  if (renderer.lost || !host.offsetWidth) return;
  // A stale picture is still drawn from (it is repainted when idle); only the very first is painted here.
  const page = currentPage() ?? paintPage(stale, redrawAll);
  const width = host.offsetWidth;
  const height = host.offsetHeight;
  const size = `${width}x${height}`;
  if (size !== instance.size) {
    instance.size = size;
    instance.radius = parseFloat(getComputedStyle(host).borderTopLeftRadius) || 0;
  }
  const rect = host.getBoundingClientRect();
  const ok = renderer.draw(
    page,
    {
      width,
      height,
      radius: instance.radius,
      x: rect.left + scrollX - page.docX,
      y: rect.top + scrollY - page.docY,
      density: Math.min(devicePixelRatio || 1, 2),
    },
    CLEAR_LOOK, // one look for every piece of glass, so they all render the same
  );
  if (ok) host.setAttribute("data-gl", "");
}

// A new picture of the page has to be uploaded and blurred by every piece of glass that shows it: the one
// costly step. Pieces that are ready draw at once; the others load one per frame, so a repaint never stacks
// several uploads into a single frame (what keeps the glass at 60 fps).
let loading: Instance[] = [];
let loadingFrame = 0;

function loadNext() {
  loadingFrame = 0;
  const next = loading.shift();
  if (next && instances.has(next) && visible(next.host)) draw(next);
  if (loading.length) loadingFrame = requestAnimationFrame(loadNext);
}

// Pieces that are on the page but not in view yet (the stories' chips and dots below the fold) load the new
// page picture in idle time, one per idle slot, so that scrolling to them does not have to upload and blur it
// in the middle of a frame (a first scroll used to drop frames exactly there). Only those within about two
// screens, and never the hidden ones (tooltips): each loaded piece keeps about 20 MB of textures.
let warming = 0;

function warmable(host: HTMLElement) {
  if (!host.isConnected || !host.offsetWidth || getComputedStyle(host).visibility === "hidden")
    return false;
  const { top, bottom } = host.getBoundingClientRect();
  return bottom > -innerHeight && top < innerHeight * 2;
}

function warmNext() {
  warming = 0;
  const page = currentPage();
  if (!page || isStale()) return;
  const next = [...instances].find(
    (i) => !i.renderer.lost && !i.renderer.ready(page) && !visible(i.host) && warmable(i.host),
  );
  if (!next) return;
  next.renderer.prepare(page, CLEAR_LOOK.blur);
  warming = later(warmNext) as number;
}

function warmLater() {
  if (!warming) warming = later(warmNext) as number;
}

function redrawAll() {
  const page = currentPage();
  loading = [];
  for (const instance of instances) {
    if (!visible(instance.host)) continue;
    if (page && !instance.renderer.ready(page)) loading.push(instance);
    else draw(instance);
  }
  if (loading.length && !loadingFrame) loadingFrame = requestAnimationFrame(loadNext);
}

function redrawIn(scope: Element | null) {
  if (!scope) return;
  for (const instance of instances)
    if (scope.contains(instance.host) || instance.host.contains(scope)) draw(instance);
}

function refreshIn(scope: Element | null) {
  if (!scope) return;
  const started = performance.now();
  const box = scope.getBoundingClientRect();
  paintRegion(
    {
      left: Math.max(0, box.left),
      top: box.top,
      right: Math.min(innerWidth, box.right),
      bottom: box.bottom,
    },
    stale,
  );
  const painted = performance.now();
  redrawAll();
  performance.measure("glass-refresh-paint", { start: started, end: painted });
  performance.measure("glass-refresh-draw", { start: painted, end: performance.now() });
}

const onScroll = () => {
  if (!frame)
    frame = requestAnimationFrame(() => {
      frame = 0;
      if (!covers()) markStale();
      redrawAll();
    });
  clearTimeout(scrolling);
  scrolling = window.setTimeout(() => {
    if (isStale() || !covers(MARGIN / 3)) repaintLater();
  }, 140);
};
const onResize = () => {
  repaintLater();
  redrawAll();
};
const onTransition = (e: Event) => {
  if (e.target instanceof Element) redrawIn(e.target);
};

/** Puts a glass element under the manager; returns what undoes it, or null without WebGL2. */
export function registerGlass(host: HTMLElement, canvas: HTMLCanvasElement) {
  const renderer = GlassRenderer.create(canvas);
  if (!renderer) return null;
  const instance: Instance = { host, renderer, radius: 0, size: "" };
  if (!instances.size) {
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    document.addEventListener("transitionend", onTransition, true);
  }
  instances.add(instance);
  const watch = new ResizeObserver(() => draw(instance));
  watch.observe(host);
  // Painted while the page is idle, before the glass is first shown.
  later(() => {
    if (instances.has(instance) && (!currentPage() || isStale())) paintPage(stale, redrawAll);
    if (visible(host)) draw(instance);
    warmLater();
  });
  return () => {
    watch.disconnect();
    instances.delete(instance);
    host.removeAttribute("data-gl");
    renderer.destroy();
    if (!instances.size) {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      document.removeEventListener("transitionend", onTransition, true);
      cancelIdle();
      dropPage();
    }
  };
}

setRedraw(redrawIn, refreshIn);
