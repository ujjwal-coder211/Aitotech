import type { Metadata } from 'next';
import { Fragment } from 'react';
import Image from 'next/image';
import { dataPrinciples, stack } from '@/data/homepage';
import { companyFacts, difference, values } from '@/data/about';
import { site } from '@/data/siteContent';
import PageShell from '@/components/ap/PageShell';
import PageIntro from '@/components/ap/PageIntro';
import CxSectionHead from '@/components/cx/CxSectionHead';
import Reveal from '@/components/ap/Reveal';
import JsonLdScript from '@/components/seo/JsonLdScript';
import FinalCta from '@/components/ap/FinalCta';

export const metadata: Metadata = {
  title: 'About AitoTech — Digital Solutions Studio in Delhi',
  description:
    'AitoTech is a founder-led technology studio in Delhi, registered as AITOTECH (Udyam UDYAM-DL-11-0172534). We build websites, web and mobile applications, custom software and AI automation for businesses across India.',
  alternates: { canonical: '/about' },
};

/**
 * The company page.
 *
 * This is the page a search engine, an assistant or a cautious buyer reads to
 * work out whether AitoTech is a real business. So it leads with facts that
 * can be checked — the registration, the address, where we work — and then
 * answers the question anyone hiring a technology vendor is actually asking:
 * what will this be like, and what happens when it goes wrong.
 *
 * The breadcrumb markup is here rather than in the layout because it is the
 * only page under /about; the organisation itself is described once, in the
 * root layout, and nothing here repeats it.
 */

const letter = [
  'I started AitoTech in Delhi with one goal: give small and growing businesses the kind of websites, software and automation that usually only large companies can afford.',
  'We are small and engineering-first, and we build our own products too. Building them keeps us honest — every client project gets the same discipline we apply to our own.',
  'No slide decks, no outsourcing chains. You talk to the people who build your system, and every engagement starts with a working demo of your own workflow, so you see exactly what you are getting before you commit.',
];

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLdScript
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: site.website },
              { '@type': 'ListItem', position: 2, name: 'About', item: `${site.website}/about` },
            ],
          },
        ]}
      />

      <PageIntro
        eyebrow="About"
        title={
          <>
            A small studio that ships,{' '}
            <span className="cx-mark">and answers the phone</span>
          </>
        }
        description="AitoTech helps businesses grow through digital solutions, AI automation and custom technology — founded on a simple belief: software should remove friction, not add complexity."
      />

      {/* The checkable facts, first. Everything below is a claim; this is not. */}
      <section className="pb-4">
        <div className="ap-wrap">
          <Reveal y={16}>
            <dl className="cx-card grid gap-px overflow-hidden bg-hairline sm:grid-cols-2 lg:grid-cols-4">
              {companyFacts.map((f) => (
                <div key={f.label} className="bg-white px-6 py-5">
                  <dt className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
                    {f.label}
                  </dt>
                  <dd className="mt-2 text-[15px] font-semibold leading-snug text-ink">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ── 01 · the founder ── */}
      <section className="ap-sec">
        <div className="ap-wrap">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.68fr)_minmax(0,1fr)] lg:gap-14">
            <Reveal y={20}>
              <div className="overflow-hidden rounded-[22px] border border-hairline">
                <Image
                  src="/images/founder.jpg"
                  alt="Ujjwal — Founder and CEO, AitoTech"
                  width={640}
                  height={800}
                  className="h-auto w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-quiet-soft">
                Ujjwal · Founder &amp; CEO · Delhi, India
              </p>
            </Reveal>

            <Reveal stagger={0.08} y={18}>
              <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.16em] text-quiet-soft">
                01 — Why we exist
              </p>
              <h2 className="cx-h2 mb-6 !text-[clamp(24px,3vw,36px)]">
                A note from the founder
              </h2>
              {letter.map((para) => (
                <p key={para} className="mb-4 max-w-[58ch] text-[15.5px] leading-[1.75] text-quiet">
                  {para}
                </p>
              ))}
              <p className="mt-5 text-sm font-semibold text-azure-deep">
                — Ujjwal, Founder &amp; CEO
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 02 · the comparison ── */}
      <section className="ap-sec bg-wash">
        <div className="ap-wrap">
          <CxSectionHead
            eyebrow="02 — What we promise"
            title="What hiring us is actually like."
            lead="Not slogans. These are the commitments the rest of this site already makes, written down in one place."
            className="mb-12"
          />

          <Reveal y={18} className="mx-auto max-w-[940px]">
            <div className="cx-card overflow-hidden">
              <div className="grid grid-cols-2 gap-px bg-hairline">
                <div className="bg-wash px-5 py-4 text-[11.5px] font-bold uppercase tracking-[0.12em] text-quiet-soft sm:px-7">
                  The usual experience
                </div>
                <div className="bg-navy px-5 py-4 text-[11.5px] font-bold uppercase tracking-[0.12em] text-white sm:px-7">
                  Working with AitoTech
                </div>

                {difference.map((row) => (
                  <Fragment key={row.usual}>
                    <div className="flex gap-3 bg-white px-5 py-5 text-[14.5px] leading-relaxed text-quiet-soft sm:px-7">
                      <span aria-hidden className="mt-[7px] h-px w-3 flex-none bg-[#cfdcec]" />
                      {row.usual}
                    </div>
                    <div className="flex gap-3 bg-white px-5 py-5 text-[14.5px] font-medium leading-relaxed text-ink sm:px-7">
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
                      {row.ours}
                    </div>
                  </Fragment>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 03 · values ── */}
      <section className="ap-sec">
        <div className="ap-wrap">
          <CxSectionHead
            eyebrow="03 — Our values"
            title="Four things we will not trade away."
            className="mb-12"
          />

          <Reveal stagger={0.06} y={16} className="grid gap-4 sm:grid-cols-2">
            {values.map((v, i) => (
              <div key={v.title} className="cx-card p-7">
                <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-azure-wash text-[13px] font-bold text-azure-deep">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mb-2.5 text-[18px] font-bold">{v.title}</h3>
                <p className="text-[14.5px] leading-relaxed text-quiet">{v.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── 04 · how we work ── */}
      <section className="ap-sec bg-wash">
        <div className="ap-wrap">
          <Reveal stagger={0.08} y={18} className="grid gap-11 lg:grid-cols-2">
            <div>
              <p className="ap-eyebrow mb-3.5">Built on</p>
              <h2 className="mb-5 text-[23px] font-extrabold">
                Production-grade tools, not experiments.
              </h2>
              <div className="flex flex-wrap gap-2">
                {stack.map((tool) => (
                  <span key={tool} className="ap-chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="ap-eyebrow mb-3.5">How we handle your data</p>
              <h2 className="mb-5 text-[23px] font-extrabold">Your systems stay yours.</h2>
              <ul className="grid gap-3">
                {dataPrinciples.map((line) => (
                  <li key={line} className="flex gap-3 text-[14.5px] text-quiet">
                    <span className="mt-[11px] h-0.5 w-3.5 flex-none bg-azure" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── where to find us — the entity, stated for people and for machines ── */}
      <section className="ap-sec pt-0">
        <div className="ap-wrap">
          <Reveal y={16} className="cx-card p-7 sm:p-9">
            <h2 className="mb-2 text-[20px] font-extrabold">Where to find us</h2>
            <p className="mb-6 max-w-[60ch] text-[14.5px] leading-relaxed text-quiet">
              These are the only accounts AitoTech runs. Anything else using the name is not us.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {[
                { label: 'LinkedIn', href: site.social.linkedin },
                { label: 'Instagram', href: site.social.instagram },
                { label: 'YouTube', href: site.social.youtube },
                { label: 'Facebook', href: site.social.facebook },
                { label: 'X', href: site.social.x },
                { label: 'Google Maps', href: site.googleMapsUrl },
              ]
                .filter((l) => l.href)
                .map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ap-chip transition-colors hover:border-[#c7d3e3] hover:text-azure-deep"
                  >
                    {l.label} <span aria-hidden>↗</span>
                  </a>
                ))}
              <a href={`mailto:${site.email}`} className="ap-chip transition-colors hover:border-[#c7d3e3] hover:text-azure-deep">
                {site.email}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </PageShell>
  );
}
