// The only part of the glass that the always-loaded components know: a handle that stays empty until
// the lazy glass chunk loads and fills it. Importing the manager here instead would pull the whole
// renderer into the first load.
type Redraw = (scope: Element | null) => void;

let handler: Redraw | null = null;
let refresher: Redraw | null = null;

/** Called by the manager when it loads. */
export const setRedraw = (next: Redraw | null, refresh: Redraw | null = null) => {
  handler = next;
  refresher = refresh;
};

/** Paints again the page under `scope` into the picture the glass reads (for content that moves), then
 *  redraws the glass. A no-op until the glass has loaded. */
export const refreshGlass: Redraw = (scope) => refresher?.(scope);

/** Redraws the glass inside (or equal to) `scope`: call it after moving it. A no-op until the glass has loaded. */
export const redrawGlass: Redraw = (scope) => handler?.(scope);
