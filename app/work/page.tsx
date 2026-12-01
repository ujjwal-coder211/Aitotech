import type { Metadata } from 'next';
import Link from 'next/link';
import { work } from '@/data/work';
import { site } from '@/data/siteContent';
import PageShell from '@/components/ap/PageShell';
import PageIntro from '@/components/ap/PageIntro';
import Reveal from '@/components/ap/Reveal';
import JsonLdScript from '@/components/seo/JsonLdScript';
import FinalCta from '@/components/ap/FinalCta';

export const metadata: Metadata = {
  title: 'Our work — client websites we have built',
  description:
    'Client websites built by AitoTech, all live and open to anyone: Safe Ace Solutions and Fifdred Infotech. What the problem was, what we did about it, and what each one is built on.',
  alternates: { canonical: '/work' },
};

/**
 * The portfolio.
 *
 * Two projects is a small portfolio, and the page does not pretend otherwise
 * — there is no grid padded out with mockups or concepts. What it has
 * instead is that both links open a real site, which a longer page of
 * screenshots could not claim.
 *
 * Each entry leads with the problem rather than the deliverable, because
 * "we built a website" describes every project ever and distinguishes none
 * of them. No outcome figures: we do not know what these sites did for the
 * clients' revenue, so we do not say.
 */
export default function WorkPage() {
  return (
    <PageShell>
      <JsonLdScript
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: site.website },
              { '@type': 'ListItem', position: 2, name: 'Our work', item: `${site.website}/work` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Client work by AitoTech',
            url: `${site.website}/work`,
            about: { '@id': `${site.website}/#organization` },
            hasPart: work.map((w) => ({
              '@type': 'CreativeWork',
              name: `${w.client} website`,
              url: w.href,
              about: w.problem,
              creator: { '@id': `${site.website}/#organization` },
              dateCreated: w.year,
            })),
          },
        ]}
      />

      <PageIntro
        eyebrow="Our work"
        title={
          <>
            Two sites you can <span className="cx-mark">open right now</span>
          </>
        }
        description="A short portfolio, and deliberately so — these are real client sites that are live today, not mockups or concepts. Open either one and judge it yourself."
      />

      <section className="ap-sec pt-4">
        <div className="ap-wrap">
          <div className="mx-auto grid max-w-[940px] gap-7">
            {work.map((w, i) => (
              <Reveal key={w.slug} y={20}>
                <article className="cx-card overflow-hidden">
                  {/* header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline bg-wash px-7 py-6 sm:px-9">
                    <div>
                      <span className="mb-2 block text-[12px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
                        {String(i + 1).padStart(2, '0')} · {w.sector}
                      </span>
                      <h2 className="text-[24px] font-extrabold leading-tight sm:text-[28px]">
                        {w.client}
                      </h2>
                    </div>
                    <a
                      href={w.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cx-btn cx-btn-grad h-11 px-5 text-[14px]"
                    >
                      {w.domain}
                      <span aria-hidden>↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>

                  <div className="grid gap-px bg-hairline lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
                    {/* the problem + what we did */}
                    <div className="bg-white px-7 py-7 sm:px-9">
                      <p className="mb-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
                        The problem
                      </p>
                      <p className="mb-7 text-[15.5px] leading-relaxed text-ink">{w.problem}</p>

                      <p className="mb-3 text-[11.5px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
                        What we did
                      </p>
                      <ul className="grid gap-2.5">
                        {w.approach.map((a) => (
                          <li key={a} className="flex gap-3 text-[14.5px] leading-relaxed text-quiet">
                            <svg
                              width="15"
                              height="12"
                              viewBox="0 0 12 10"
                              fill="none"
                              className="mt-1.5 flex-none"
                              aria-hidden
                            >
                              <path
                                d="M1 5l3.2 3.2L11 1.4"
                                stroke="#2ea3e8"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* how it is built */}
                    <div className="bg-wash px-7 py-7 sm:px-9">
                      <p className="mb-3 text-[11.5px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
                        How it is built
                      </p>
                      <ul className="mb-7 grid gap-2.5">
                        {w.built.map((b) => (
                          <li key={b} className="flex gap-3 text-[14.5px] leading-relaxed text-quiet">
                            <span className="mt-[11px] h-0.5 w-3 flex-none bg-azure" />
                            {b}
                          </li>
                        ))}
                      </ul>

                      <p className="mb-3 text-[11.5px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
                        Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {w.stack.map((t) => (
                          <span key={t} className="ap-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* honest about the size of the list */}
          <Reveal y={16} className="mx-auto mt-8 max-w-[940px]">
            <div className="cx-card flex flex-wrap items-center justify-between gap-5 p-7 sm:p-8">
              <div className="max-w-[56ch]">
                <h2 className="mb-2 text-[18px] font-bold">
                  Want to see the range rather than the list?
                </h2>
                <p className="text-[14.5px] leading-relaxed text-quiet">
                  The demo templates are browsable too — business, e-commerce, restaurant, clinic,
                  real estate and portfolio. Tell us which fits and we build one around your own
                  content before you commit to anything.
                </p>
              </div>
              <Link href="/demos" className="cx-btn cx-btn-plain shrink-0">
                Browse the demos
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </PageShell>
  );
}
