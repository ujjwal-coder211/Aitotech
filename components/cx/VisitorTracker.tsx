'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { captureAttribution } from '@/lib/attribution';
import { trackVisit } from '@/lib/visitor';

/**
 * Fires a pageview on every route, and a dwell time when the visitor leaves
 * it. Mounted once in the shell, so it follows client-side navigation the
 * same way it follows a fresh load.
 *
 * Dwell is sent on `pagehide` rather than `beforeunload`: Safari and mobile
 * Chrome will not fire `beforeunload` when a tab is backgrounded or swiped
 * away, which is how most phone visits actually end, so it would quietly
 * under-report exactly the sessions worth knowing about.
 *
 * `visibilitychange` covers the other half — the visitor switching apps —
 * and the ref makes the clock restart so time with the phone in a pocket
 * does not get counted as reading.
 */
export default function VisitorTracker() {
  const pathname = usePathname();
  const startedAt = useRef<number>(Date.now());
  const sentFor = useRef<string | null>(null);

  useEffect(() => {
    captureAttribution(); // first touch, if this is the first page of the visit

    // React 18 StrictMode mounts effects twice in development; without this
    // every local pageview is logged as two.
    if (sentFor.current === pathname) return;
    sentFor.current = pathname;

    startedAt.current = Date.now();
    trackVisit('pageview', { path: pathname });
  }, [pathname]);

  useEffect(() => {
    const path = pathname;

    const flush = () => {
      const seconds = Math.round((Date.now() - startedAt.current) / 1000);
      // Under three seconds is a bounce or a mis-click, not a read.
      if (seconds >= 3) trackVisit('dwell', { path, seconds });
      startedAt.current = Date.now();
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flush();
      else startedAt.current = Date.now();
    };

    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onVisibility);
      flush(); // leaving this route counts too
    };
  }, [pathname]);

  return null;
}
