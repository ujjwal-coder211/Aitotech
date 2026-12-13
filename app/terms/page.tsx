import type { Metadata } from 'next';
import PageShell from '@/components/ap/PageShell';
import PageIntro from '@/components/ap/PageIntro';
import LegalBody, { type LegalSection } from '@/components/ap/LegalBody';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'The terms that apply when you use the AitoTech website, its demos and its contact forms.',
  alternates: { canonical: '/terms' },
};

const sections: LegalSection[] = [
  {
    heading: 'About these terms',
    paragraphs: [
      'These terms apply to your use of aitotech.in. AitoTech (registered as AITOTECH, a proprietorship with Udyam Registration No. UDYAM-DL-11-0172534, B-39, UGF, Gali No 1, Subhash Park Ext., Bindapur Matiyala Road, Uttam Nagar, New Delhi, Delhi 110059) is a software and automation studio in Delhi, India. By using this website you accept these terms.',
    ],
  },
  {
    heading: 'Using this website',
    paragraphs: [
      'You may read, share and reference this site freely. Please do not attempt to break into it, disrupt it, scrape it at a volume that degrades it for others, or use it to send unlawful or abusive content through our forms.',
    ],
  },
  {
    heading: 'Demos and examples',
    paragraphs: [
      'Demo pages, sample workflows, automation blueprints and template previews on this site are illustrative. They show how a system can be built; they are not a promise of a specific result for your business. Any figures you enter into the automation calculator produce an estimate from your own inputs, not a guarantee of savings.',
    ],
  },
  {
    heading: 'Enquiries are not a contract',
    paragraphs: [
      'Submitting a form, booking an audit or exchanging messages with us does not by itself create a binding engagement. Paid work is governed by a separate written proposal or agreement covering scope, timelines, fees and ownership.',
    ],
  },
  {
    heading: 'Intellectual property',
    paragraphs: [
      'The content, design, code and brand assets on this site belong to AitoTech unless stated otherwise. Third-party names and logos referenced on the site belong to their respective owners. Please do not reproduce our material as your own.',
    ],
  },
  {
    heading: 'Third-party services and links',
    paragraphs: [
      'This site links to and integrates with services we do not control, including WhatsApp, and links to profiles on platforms such as Instagram and LinkedIn. Their own terms and privacy policies apply when you use them.',
    ],
  },
  {
    heading: 'Availability and accuracy',
    paragraphs: [
      'We work to keep the site accurate and available, but we provide it on an as-is basis. Content may change without notice, and we do not warrant that the site will be uninterrupted or error free.',
    ],
  },
  {
    heading: 'Liability',
    paragraphs: [
      'To the extent permitted by law, AitoTech is not liable for indirect or consequential loss arising from your use of this website. Nothing in these terms limits liability that cannot be limited under applicable law.',
    ],
  },
  {
    heading: 'Your data, and what we keep',
    paragraphs: [
      'When we build or run something for you, the data inside it is yours. We claim no ownership of it, we do not sell it, and we do not keep a copy after the engagement ends. Every account it lives in is in your name and is handed over in full — the same promise we make on the rest of this site, and this clause does not quietly take it back.',
      'Running that work also produces statistics about the work itself rather than about you: how long a build step took, which of several message templates got more replies, at which point in a flow people tend to stop. We keep those, aggregated across all of our clients and stripped of anything that identifies you, your business, your staff or your customers. They are not personal data and they are not your business data; they are a record of what we have learned doing this job.',
      'We use them for one purpose: so the next thing we build starts from what the last one taught us. You benefit from every engagement that came before yours.',
    ],
    list: [
      'We will not attempt to re-identify anyone from aggregated data, or ask anyone else to.',
      'We will not sell it, and we will not share it with anyone in a form that identifies you or your customers.',
      'We will never use your customers’ contact details for anything other than the work you engaged us for.',
      'We will not show one client anything about another client that could be traced back to them.',
      'If you would rather we kept nothing at all, say so and we will write that into your agreement.',
    ],
  },
  {
    heading: 'Working on your behalf',
    paragraphs: [
      'For most client work we act on your instructions rather than our own. Under the Digital Personal Data Protection Act, 2023 and the Digital Personal Data Protection Rules, 2025 (notified 13 November 2025), that makes you the Data Fiduciary for your customers’ personal data and us a Data Processor acting for you. You decide what is collected, why, and how long it is kept; we do what your agreement says and nothing beyond it.',
      'Most Data Fiduciary obligations under those Rules — notice, consent, security safeguards, breach reporting, retention and erasure, children’s data and data principal rights — commence on 13 May 2027. Until then section 43A of the Information Technology Act, 2000 and the SPDI Rules, 2011 continue to apply. We build to the 2027 standard now rather than the one that expires, because a system built to the older rule has to be rebuilt.',
      'Where the arrangement changes — for example if we ever offer something directly to your customers under our own name — we will say so plainly at the time and ask them ourselves. We will not quietly convert data you trusted us with into data we treat as ours.',
    ],
  },
  {
    heading: 'If something goes wrong with data we hold for you',
    paragraphs: [
      'A breach in a system we built or run is reportable by you, not by us, because you are the Data Fiduciary. That only works if you hear about it in time, so we commit to telling you as soon as we become aware and in any case within 24 hours, with what we know and what we are doing about it.',
      'Rule 7 of the 2025 Rules requires a Data Fiduciary to inform the Data Protection Board and then the affected people, with the detailed report due within 72 hours. Our 24-hour window exists so that clock is yours to use rather than already half spent. We will help you prepare what you have to file.',
    ],
  },
  {
    heading: 'Children’s data',
    paragraphs: [
      'The Act treats anyone under 18 as a child and requires verifiable parental consent before their personal data is processed, with tracking, behavioural monitoring and targeted advertising directed at children prohibited outright. There is no small-business exemption.',
      'If what you have asked us to build will reach people under 18 — a coaching centre, a school, a paediatric clinic, anything with a youth audience — tell us before we start. It changes the design, not just the paperwork, and the penalties are the heaviest in the Act. If we spot it and you have not raised it, we will.',
    ],
  },
  {
    heading: 'Governing law',
    paragraphs: [
      'These terms are governed by the laws of India, and the courts at Delhi have jurisdiction over any dispute relating to this website.',
    ],
  },
  {
    heading: 'Changes',
    paragraphs: [
      'We may update these terms. The current version is always the one published on this page, with the date shown below.',
    ],
  },
];

export default function TermsPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Legal"
        title="Terms of Use"
        description="The ground rules for using this website, its demos and its forms."
      />
      <LegalBody updated="13 December 2026" sections={sections} />
    </PageShell>
  );
}
