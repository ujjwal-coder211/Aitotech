import type { ReactNode } from 'react';
import Reveal from '@/components/ap/Reveal';

/**
 * The section header of the Califyai-style layer.
 *
 * Centred by default, with the eyebrow as a small outlined pill rather than
 * the old uppercase azure caption. Every migrated section uses this so the
 * rhythm down the page stays identical — which is most of what makes the
 * reference site feel composed rather than assembled.
 */
export default function CxSectionHead({
  eyebrow,
  title,
  lead,
  align = 'center',
  tone = 'light',
  className = '',
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const centred = align === 'center';
  const dark = tone === 'dark';

  return (
    <Reveal
      stagger={0.07}
      className={`${centred ? 'mx-auto max-w-[760px] text-center' : 'max-w-[640px]'} ${className}`}
    >
      <span
        className={
          dark
            ? 'inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-[7px] text-[13px] font-semibold text-white/80'
            : 'cx-eyebrow'
        }
      >
        {eyebrow}
      </span>

      <h2 className={`cx-h2 mt-5 ${dark ? '!text-white' : ''}`}>{title}</h2>

      {lead && (
        <p
          className={`mt-5 text-[17px] leading-relaxed sm:text-[18px] ${
            dark ? 'text-white/70' : 'text-quiet'
          } ${centred ? 'mx-auto max-w-[62ch]' : 'max-w-[58ch]'}`}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}
