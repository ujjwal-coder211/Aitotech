import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { work, products, clientWork, type WorkItem } from '@/data/work';
import { site } from '@/data/siteContent';
import PageShell from '@/components/ap/PageShell';
import PageIntro from '@/components/ap/PageIntro';
import Reveal from '@/components/ap/Reveal';
import JsonLdScript from '@/components/seo/JsonLdScript';
import FinalCta from '@/components/ap/FinalCta';

export const metadata: Metadata = {
  title: 'Our work — products and client websites',
  description:
    'Everything AitoTech has shipped that you can open: Hukumkar, our QR ordering system for cafes, and client websites for Safe Ace Solutions and Fifdred Infotech. What the problem was, what we did, and what each runs on.',
  alternates: { canonical: '/work' },
};

/**
 * The portfolio.
 *
 * Products and client work are kept apart because they are not the same
 * claim. A product is ours — we chose what it should be. Client work was
 * somebody else's problem and their money, which is harder.
 *
 * Each entry leads with the problem rather than the deliverable, because
 * "we built a website" describes every project ever and distinguishes none
 * of them. The screenshots are of the real sites, so the page does not
 * depend on being believed.
 *
 * No outcome figures: we do not know what these did for anyone's revenue.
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
            name: 'Work by AitoTech',
            url: `${site.website}/work`,
            about: { '@id': `${site.website}/#organization` },
            hasPart: work.map((w) => ({
              '@type': w.kind === 'product' ? 'SoftwareApplication' : 'CreativeWork',
              name: w.kind === 'product' ? w.client : `${w.client} website`,
              url: w.href,
              about: w.problem,
              ...(w.kind === 'product'
                ? { applicationCategory: 'BusinessApplication', publisher: { '@id': `${site.website}/#organization` } }
                : { creator: { '@id': `${site.website}/#organization` } }),
              dateCreated: w.year,
            })),
          },
        ]}
      />

      <PageIntro
        eyebrow="Our work"
        title={
          <>
            Things you can <span className="cx-mark">open right now</span>
          </>
        }
        description="A short list, and deliberately so — everything here is live today, not a mockup or a concept. Open any of it and judge for yourself."
      />

      {/* ── our own products ── */}
      <section className="ap-sec pt-4">
        <div className="ap-wrap">
          <Reveal y={16} className="mx-auto mb-8 max-w-[940px]">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-quiet-soft">
              What we build for ourselves
            </p>
            <p className="mt-2.5 max-w-[62ch] text-[15.5px] leading-relaxed text-quiet">
              We run our own products on the same stack we sell. It is the honest test: if
              something does not hold up under our own business, we have no business
              recommending it to yours.
            </p>
          </Reveal>

          <div className="mx-auto grid max-w-[940px] gap-7">
            {products.map((w) => (
              <WorkCard key={w.slug} item={w} accent />
            ))}
          </div>
        </div>
      </section>

      {/* ── client work ── */}
      <section className="ap-sec bg-wash">
        <div className="ap-wrap">
          <Reveal y={16} className="mx-auto mb-8 max-w-[940px]">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-quiet-soft">
              What we build for clients
            </p>
            <p className="mt-2.5 max-w-[62ch] text-[15.5px] leading-relaxed text-quiet">
              Both of these are live, and both are shared with the client&rsquo;s permission.
            </p>
          </Reveal>

          <div className="mx-auto grid max-w-[940px] gap-7">
            {clientWork.map((w) => (
              <WorkCard key={w.slug} item={w} />
            ))}
          </div>

          <Reveal y={16} className="mx-auto mt-8 max-w-[940px]">
            <div className="cx-card flex flex-wrap items-center justify-between gap-5 p-7 sm:p-8">
              <div className="max-w-[56ch]">
                <h2 className="mb-2 text-[18px] font-bold">
                  Want to see the range rather than the list?
                </h2>
                <p className="text-[14.5px] leading-relaxed text-quiet">
                  The demo templates are browsable too — business, e-commerce, restaurant,
                  clinic, real estate and portfolio. Tell us which fits and we build one around
                  your own content before you commit to anything.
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

function WorkCard({ item: w, accent = false }: { item: WorkItem; accent?: boolean }) {
  return (
    <Reveal y={20}>
      <article className="cx-card overflow-hidden">
        {/* a real screenshot — the page should not depend on being believed */}
        {w.image && (
          <a
            href={w.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block overflow-hidden border-b border-hairline bg-wash"
          >
            <Image
              src={w.image}
              alt={`The ${w.client} website as it looks today`}
              width={1280}
              height={820}
              sizes="(min-width: 1024px) 940px, 100vw"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </a>
        )}

        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline bg-white px-7 py-6 sm:px-9">
          <div>
            <span className="mb-2 block text-[12px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
              {w.sector}
            </span>
            <h2 className="text-[24px] font-extrabold leading-tight sm:text-[28px]">
              {w.client}
              {w.tagline && (
                <span className="ml-3 align-middle text-[15px] font-semibold text-quiet">
                  {w.tagline}
                </span>
              )}
            </h2>
          </div>
          <a
            href={w.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`cx-btn h-11 px-5 text-[14px] ${accent ? 'cx-btn-grad' : 'cx-btn-plain'}`}
          >
            {w.domain}
            <span aria-hidden>↗</span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <div className="grid gap-px bg-hairline lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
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
  );
}
