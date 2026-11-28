'use client';

import { useState } from 'react';
import { faqs } from '@/data/faq';
import CxSectionHead from './CxSectionHead';
import Reveal from '@/components/ap/Reveal';

/**
 * The FAQ accordion, built the way the reference site builds it: a stack of
 * soft rounded rows, the question in bold on the left, a dark circular toggle
 * on the right that turns from + to ×.
 *
 * Native <button> per row with aria-expanded and a real region, so it works
 * from the keyboard and a screen reader announces it — the reference site's
 * version does not, and that is one of the things not worth copying.
 *
 * Open one at a time: this is a list someone skims, and leaving several
 * expanded turns it back into the wall of text the accordion existed to avoid.
 */
export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="ap-sec bg-wash">
      <div className="ap-wrap">
        <CxSectionHead
          eyebrow="FAQs"
          title="Frequently asked questions"
          lead="The things people ask before they get in touch. If yours is not here, ask it on the call — it is free."
          className="mb-12 sm:mb-14"
        />

        <Reveal stagger={0.04} y={14} className="mx-auto flex max-w-[820px] flex-col gap-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-[18px] border transition-colors duration-200 ${
                  isOpen ? 'border-[#d6e2f0] bg-white' : 'border-transparent bg-white/70'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    id={`faq-button-${i}`}
                    className="flex w-full items-center gap-5 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="flex-1 text-[16px] font-bold leading-snug text-ink sm:text-[17px]">
                      {item.q}
                    </span>
                    <span
                      aria-hidden
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[transform,background-color] duration-300 ${
                        isOpen ? 'rotate-45 bg-azure-deep' : 'bg-ink'
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                        <path
                          d="M8 2v12M2 8h12"
                          stroke="#fff"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  hidden={!isOpen}
                  className="px-5 pb-6 pr-16 text-[15.5px] leading-relaxed text-quiet sm:px-6"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
