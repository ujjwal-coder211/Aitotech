/**
 * Who is on the site, before they tell us.
 *
 * Two random ids, both generated in the visitor's own browser:
 *
 *   visitor_id  localStorage   survives across visits, so somebody who
 *                              reads the pricing three times in a week is
 *                              recognisably the same browser
 *   session_id  sessionStorage one visit, gone when the tab closes
 *
 * Neither is derived from anything about the person. No IP, no device
 * fingerprint, no third-party script: the ids are random, they are ours
 * alone, and they are meaningless anywhere but this site. Until somebody
 * fills the form there is no name attached to either, and that is the whole
 * design — we learn that *a* browser keeps coming back, not who it is.
 *
 * lib/attribution.ts already answers "where did this visit come from" and
 * stays the source of truth for that; this file only adds identity and the
 * beacon. Both are read here so one request carries the full picture.
 *
 * Everything is wrapped in try/catch. Storage throws in private mode and
 * when a browser blocks it, and analytics is never worth breaking a page for.
 */

import { readAttribution } from './attribution';

const VISITOR_KEY = 'aitotech_vid';
const SESSION_KEY = 'aitotech_sid';

export type EventKind = 'pageview' | 'dwell' | 'cta' | 'form_start' | 'form_submit';

function randomId(): string {
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  } catch {
    /* fall through */
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

/** Stable per browser. Returns '' when storage is unavailable. */
export function visitorId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let id = window.localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = randomId();
      window.localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return '';
  }
}

/** Stable per visit. */
export function sessionId(): string {
  if (typeof window === 'undefined') return '';
  try {
    let id = window.sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = randomId();
      window.sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return '';
  }
}

/** Coarse enough to be useful, too coarse to identify anyone. */
function device(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 768) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

/**
 * Send one event.
 *
 * `sendBeacon` where it exists, because a pageview fired as the visitor
 * navigates away is exactly the one a normal fetch drops. `keepalive` fetch
 * is the fallback, and a failure is swallowed either way.
 */
export function trackVisit(kind: EventKind, extra?: { seconds?: number; path?: string }): void {
  if (typeof window === 'undefined') return;

  const vid = visitorId();
  const sid = sessionId();
  if (!vid || !sid) return; // storage blocked — nothing to correlate, so don't log

  const attribution = readAttribution();

  const body = JSON.stringify({
    visitor_id: vid,
    session_id: sid,
    kind,
    path: extra?.path ?? window.location.pathname,
    seconds: extra?.seconds,
    device: device(),
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
    referrer: attribution.referrer,
  });

  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }));
      return;
    }
  } catch {
    /* fall through to fetch */
  }

  try {
    void fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* nothing worth breaking a page for */
  }
}
