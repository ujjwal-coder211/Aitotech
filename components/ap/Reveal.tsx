'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { initGsap, prefersReducedMotion, ScrollTrigger } from '@/lib/motion';

interface RevealProps {
  children: ReactNode;
  /** Seconds to wait after the element enters view. */
  delay?: number;
  /** Distance in px the content rises from. */
  y?: number;
  /** Stagger direct children instead of moving the wrapper as one block. */
  stagger?: number;
  className?: string;
}

/**
 * Scroll-triggered entrance.
 *
 * `gsap.from()` hides the content first and reveals it when the trigger
 * fires. That is fine for something further down the page and was quietly
 * catastrophic for the hero: ScrollTrigger measures on creation, the webfonts
 * had not settled, and anything already on screen could end up with its
 * trigger start computed as already passed in a way that never fired. The
 * hero sat at opacity 0 — the first thing every visitor saw was an empty
 * page.
 *
 * Two defences, because this failing silently is worse than it not animating:
 *
 *   1. Anything already within the viewport on mount animates immediately,
 *      with no ScrollTrigger at all. Above-the-fold content has no reason to
 *      wait for a scroll that already happened.
 *   2. A watchdog. If the element is somehow still invisible a second after
 *      mount, its inline styles are cleared and it simply shows. A missing
 *      animation is a small loss; missing content is not.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 20,
  stagger,
  className,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const gsap = initGsap();
    if (!gsap) return;

    const targets = stagger ? Array.from(el.children) : el;

    // Already on screen? Then there is no scroll to wait for.
    const box = el.getBoundingClientRect();
    const onScreen = box.top < window.innerHeight * 0.92 && box.bottom > 0;

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        opacity: 0,
        y,
        duration: 0.7,
        delay,
        ease: 'power3.out',
        stagger: stagger ?? 0,
        ...(onScreen
          ? {}
          : { scrollTrigger: { trigger: el, start: 'top 86%', once: true } }),
      });
    }, el);

    // Webfonts change layout, which changes where every trigger should start.
    // Without this the measurements taken above can be wrong by a line height.
    let refreshed = false;
    const refresh = () => {
      if (refreshed) return;
      refreshed = true;
      ScrollTrigger.refresh();
    };
    if (document.fonts?.status === 'loaded') refresh();
    else document.fonts?.ready.then(refresh).catch(() => {});

    // The watchdog. Nothing should still be invisible a second later.
    const watchdog = window.setTimeout(() => {
      const list = (stagger ? Array.from(el.children) : [el]) as HTMLElement[];
      for (const node of list) {
        if (Number(getComputedStyle(node).opacity) < 0.95) {
          gsap.set(node, { clearProps: 'opacity,transform' });
        }
      }
    }, 1000 + delay * 1000);

    return () => {
      window.clearTimeout(watchdog);
      ctx.revert();
    };
  }, [delay, y, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
