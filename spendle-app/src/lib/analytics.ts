/**
 * Analytics for Spendle.
 *
 * GA4: sent through the site's existing gtag (G-T4DT9ES451, loaded in index.html). Event names are
 * prefixed `spendle_` so they're easy to find among the site's other events.
 *
 * Meta Pixel: the same two moments are forwarded as custom events (see `metaEventsFor`), through the
 * site's fbq (loaded in index.html), so game starts and completions can build audiences and be used
 * as conversions in Ads Manager.
 *
 * In dev the events are logged instead of sent, so local play never pollutes the live properties.
 */
type Params = Record<string, string | number | boolean>;
type Gtag = (command: "event", name: string, params?: Params) => void;
type Fbq = (command: "trackCustom", name: string, params?: Params) => void;

export const EVENTS = {
  gameStart: "spendle_game_start",
  gameComplete: "spendle_game_complete",
} as const;

/** Meta custom event names. Case-sensitive in Events Manager — change them here only. */
export const META_EVENTS = {
  dailyStart: "Spendle_Daily_Start",
  endlessStart: "Spendle_Endless_start",
  /** Fires for every start, daily or endless (the union of the two above). */
  start: "Spendle_start",
  complete: "Spendle_Complete",
} as const;

/** Which Meta custom events a GA event maps to. A start fires its mode event and the union event. */
export function metaEventsFor(name: string, params: Params): string[] {
  if (name === EVENTS.gameStart) {
    return [params.game_mode === "daily" ? META_EVENTS.dailyStart : META_EVENTS.endlessStart, META_EVENTS.start];
  }
  if (name === EVENTS.gameComplete) return [META_EVENTS.complete];
  return [];
}

export function track(name: string, params: Params = {}): void {
  const metaEvents = metaEventsFor(name, params);
  if (import.meta.env.DEV) {
    console.debug("[ga]", name, params);
    for (const m of metaEvents) console.debug("[meta]", m, params);
    return;
  }
  try {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (typeof gtag === "function") gtag("event", name, params);
  } catch {
    /* analytics must never break the game */
  }
  try {
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (typeof fbq === "function") for (const m of metaEvents) fbq("trackCustom", m, params);
  } catch {
    /* analytics must never break the game */
  }
}
