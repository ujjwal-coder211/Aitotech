'use client';

import { useEffect, useRef } from 'react';
import { initGsap, prefersReducedMotion, isCompact } from '@/lib/motion';

/**
 * The reference site's signature: a sentence whose words darken one by one as
 * you scroll through it, so reading and scrolling happen at the same pace.
 *
 * Used sparingly — on the one line that carries the argument, never on body
 * copy. The effect works because it slows a reader down, and slowing a reader
 * down is only a gift once per page.
 *
 * The text is in the DOM as real text before any of this runs; the spans are
 * wrappers around the same words, not replacements, so a crawler, an
 * assistant and a screen reader all see an ordinary heading. With reduced
 * motion, or on a phone where the whole line is on screen at once and there
 * is no scroll distance to scrub against, it renders dark and still.
 */
export default function WordReveal({
  text,
  className = '',
  as: Tag = 'h2',
}: {
  text: string;
  className?: string;
  as?: 'h2' | 'h3' | 'p';
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isCompact()) return;

    const gsap = initGsap();
    if (!gsap) return;

    const words = el.querySelectorAll<HTMLElement>('[data-word]');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { color: '#c3cedd' },
        {
          color: '#0b1729',
          ease: 'none',
          stagger: 0.4,
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            end: 'bottom 55%',
            scrub: 0.6,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  return (
    <Tag ref={ref as never} className={className}>
      {text.split(' ').map((word, i) => (
        <span key={`${word}-${i}`} data-word className="transition-none">
          {word}
          {i < text.split(' ').length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  );
}
