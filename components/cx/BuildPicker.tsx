'use client';

import { useState } from 'react';
import Link from 'next/link';
import ServiceIcon from '@/components/ServiceIcon';
import { serviceGroups, catalogue, type ServiceGroupId } from '@/data/services';
import CxSectionHead from './CxSectionHead';
import Reveal from '@/components/ap/Reveal';
import { trackCta } from '@/lib/analytics';

/**
 * "What do you want to build?" — the one idea worth taking wholesale from
 * wabsyin.in.
 *
 * A visitor who already knows what they want should not have to read twelve
 * cards to find it. They pick the shape of the job and get only that: what it
 * covers, what they end up with, and a way to start the conversation about
 * it. Everything shown is read from data/services.ts, so the picker cannot
 * drift from the catalogue the rest of the site is built from.
 *
 * What each group is *for* is stated here rather than in the catalogue
 * because it is a sales answer, not a service definition — "what you end up
 * with" belongs to the pitch, and the catalogue stays the source of truth for
 * what the services actually are.
 */

const OUTCOME: Record<ServiceGroupId, { outcome: string; delivered: string[] }> = {
  presence: {
    outcome: 'People find you, and the ones who do get in touch.',
    delivered: [
      'A site that loads fast on a phone, where most of your customers are',
      'Enquiry forms and WhatsApp buttons that actually reach you',
      'Search and analytics set up properly, not left for later',
      'Content you can change yourself without calling us',
    ],
  },
  software: {
    outcome: 'The spreadsheet nobody wants to touch becomes something your team trusts.',
    delivered: [
      'Logins and roles, so people see only what they should',
      'The screens your team actually works in, not generic admin panels',
      'Your existing data moved across, not left behind',
      'Hosting, backups and a handover of every account',
    ],
  },
  automation: {
    outcome: 'The repetitive half of the day stops needing a person.',
    delivered: [
      'Replies that go out in seconds, at 11 PM as readily as 11 AM',
      'Follow-ups that happen without anyone remembering to send them',
      'Everything logged, and a human approval step before anything sensitive',
      'Runs on your own numbers and accounts, so it stays yours',
    ],
  },
};

export default function BuildPicker() {
  const [active, setActive] = useState<ServiceGroupId>('presence');
  const group = serviceGroups.find((g) => g.id === active)!;
  const services = catalogue.filter((s) => s.group === active).sort((a, b) => a.order - b.order);
  const detail = OUTCOME[active];

  return (
    <section id="services" className="ap-sec">
      <div className="ap-wrap">
        <CxSectionHead
          eyebrow="Start here"
          title="What do you want to build?"
          lead="Pick the one that sounds like your problem. We will tell you on the call if it is actually a different one."
          className="mb-10 sm:mb-12"
        />

        <Reveal className="mb-8">
          <div role="tablist" aria-label="What do you want to build?" className="flex flex-wrap justify-center gap-2.5">
          {serviceGroups.map((g) => {
            const on = g.id === active;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="build-panel"
                onClick={() => setActive(g.id)}
                className={`cursor-pointer rounded-full px-5 py-3 text-[14.5px] font-semibold transition-all duration-200 ${
                  on
                    ? 'bg-gradient-to-r from-azure to-iris text-white shadow-[0_12px_28px_-12px_rgba(79,70,229,0.55)]'
                    : 'border border-hairline bg-white text-quiet hover:border-[#c7d3e3] hover:text-ink'
                }`}
              >
                {g.label}
              </button>
            );
          })}
          </div>
        </Reveal>

        <div
          id="build-panel"
          role="tabpanel"
          className="cx-card mx-auto max-w-[1040px] overflow-hidden"
        >
          <div className="grid gap-px bg-hairline lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="bg-white p-7 sm:p-9">
              <p className="ap-eyebrow mb-3">{group.label}</p>
              <h3 className="text-[22px] font-extrabold leading-snug sm:text-[26px]">
                {group.title}
              </h3>
              <p className="mt-4 text-[15.5px] leading-relaxed text-quiet">{group.blurb}</p>

              <p className="mt-6 rounded-2xl bg-azure-wash px-5 py-4 text-[15px] font-semibold leading-snug text-navy">
                {detail.outcome}
              </p>

              <p className="mb-3 mt-7 text-[12px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
                What you end up with
              </p>
              <ul className="space-y-2.5">
                {detail.delivered.map((d) => (
                  <li key={d} className="flex gap-2.5 text-[14.5px] leading-relaxed text-quiet">
                    <svg
                      width="15"
                      height="12"
                      viewBox="0 0 12 10"
                      fill="none"
                      className="mt-1.5 shrink-0"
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
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-wash p-7 sm:p-9">
              <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.14em] text-quiet-soft">
                {services.length} services in this area
              </p>

              <div className="space-y-2">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-3.5 rounded-2xl border border-transparent bg-white px-4 py-3.5 transition-colors duration-200 hover:border-[#d6e2f0]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-azure-wash text-azure-deep transition-colors duration-200 group-hover:bg-azure group-hover:text-white">
                      <ServiceIcon name={s.icon} className="h-4 w-4" />
                    </span>
                    <span className="flex-1 text-[14.5px] font-semibold text-ink">{s.title}</span>
                    <span className="text-azure-deep transition-transform duration-200 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                ))}
              </div>

              <Link
                href={`/contact?group=${active}`}
                onClick={() => trackCta('Discuss Your Project', `build_picker_${active}`)}
                className="cx-btn cx-btn-grad mt-6 w-full"
              >
                Discuss your project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
