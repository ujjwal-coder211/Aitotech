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
      'For most client work we act on your instructions rather than our own. Under India’s Digital Personal Data Protection Act, 2023, that makes you the Data Fiduciary for your customers’ personal data and us a Data Processor acting for you. You decide what is collected, why, and how long it is kept; we do what your agreement says and nothing beyond it.',
      'Where that changes — for example if we ever offer something directly to your customers under our own name — we will say so plainly at the time and ask them ourselves. We will not quietly convert data you trusted us with into data we treat as ours.',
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
