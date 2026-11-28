import type { ReactNode } from 'react';
import Reveal from './Reveal';

interface PageIntroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
}

/**
 * The opening block every inner marketing page starts with.
 *
 * Centred, on the same soft blue wash as the homepage hero and with the same
 * pill eyebrow, so arriving on /services from the homepage feels like staying
 * on one site rather than crossing into an older one. The nav floats over
 * this, which is why there is extra room at the top.
 */
export default function PageIntro({ eyebrow, title, description, children }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden pb-14 pt-16 sm:pb-18 sm:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -top-24 bg-gradient-to-b from-[#e8f2fd] via-[#f4f9fe] to-white"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 48% 44% at 50% 0%, rgba(99,102,241,0.11), transparent 72%)',
        }}
      />

      <div className="ap-wrap relative">
        <Reveal stagger={0.08} className="mx-auto max-w-[800px] text-center">
          <span className="cx-eyebrow">{eyebrow}</span>

          <h1 className="cx-h1 mt-5 !text-[clamp(32px,4.8vw,58px)]">{title}</h1>

          {description && (
            <p className="mx-auto mt-6 max-w-[60ch] text-[17px] leading-relaxed text-quiet sm:text-[18px]">
              {description}
            </p>
          )}

          {children}
        </Reveal>
      </div>
    </section>
  );
}
