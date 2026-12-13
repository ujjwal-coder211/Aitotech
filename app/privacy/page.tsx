import type { Metadata } from 'next';
import PageShell from '@/components/ap/PageShell';
import PageIntro from '@/components/ap/PageIntro';
import LegalBody, { type LegalSection } from '@/components/ap/LegalBody';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How AitoTech collects, uses, stores and protects the information you share through our website, contact form and WhatsApp.',
  alternates: { canonical: '/privacy' },
};

const sections: LegalSection[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      'AitoTech (registered as AITOTECH, a proprietorship with Udyam Registration No. UDYAM-DL-11-0172534, B-39, UGF, Gali No 1, Subhash Park Ext., Bindapur Matiyala Road, Uttam Nagar, New Delhi, Delhi 110059) is a software and automation studio in Delhi, India. This policy explains what we do with information you share through aitotech.in. If you have any question about it, write to info@aitotech.in.',
    ],
  },
  {
    heading: 'What we collect',
    paragraphs: ['We only collect what you choose to send us:'],
    list: [
      'Contact form: your name, email address, business name (optional) and the message you write.',
      'Waitlist and product forms: your name, email address, and the role or interest you select.',
      'WhatsApp: if you start a WhatsApp conversation with us, that conversation and your phone number sit in WhatsApp, which is operated by Meta under its own terms.',
      'Standard server logs kept by our hosting provider, which can include your IP address and browser type.',
      'Visit measurement: which of our pages you opened, roughly how long each was on screen, whether the screen is phone-sized, and the site or campaign that sent you. This is tied to a random identifier your own browser creates (see “Recognising a returning browser” below), not to you.',
    ],
  },
  {
    heading: 'Recognising a returning browser',
    paragraphs: [
      'So that we can tell a first visit from a fourth, your browser generates two random identifiers and stores them itself — one that lasts until you close the tab, and one that stays until you clear your browser data. They are random numbers. They are not built from your IP address, your device or anything about you, they are meaningless on any other website, and on their own they can never tell us who you are.',
      'We use them for one thing: to notice that somebody has read the same pages several times and may want a reply. If you then send us an enquiry, we can connect that enquiry to the visits that came before it, which is how we know whether to call you about websites or about automation. If you never get in touch, the record stays anonymous and we have no way to turn it back into a person.',
      'Clearing your browser storage for this site erases both identifiers, and your next visit starts over as a stranger.',
    ],
  },
  {
    heading: 'Why we use it',
    paragraphs: [
      'To reply to your enquiry, prepare a proposal, deliver work you have asked for, and keep a record of our correspondence. We do not sell your information, and we do not use it for advertising.',
    ],
  },
  {
    heading: 'Where it is stored',
    paragraphs: [
      'Enquiries are stored in our own database hosted on Supabase, with row-level security so records are only readable by an authenticated member of our team. The website is hosted on Vercel. If we have enabled email notifications, a copy of your enquiry is also delivered to us by email.',
    ],
  },
  {
    heading: 'Analytics and cookies',
    paragraphs: [
      'We use two tools to understand how this site is used. Vercel Web Analytics reports aggregate figures such as page views and does not set cookies. Google Analytics sets its own cookies (named _ga) so it can count returning visits and see which pages and buttons are used. Google processes that data under its own privacy policy.',
      'Our own visit measurement, described above, runs on this site alone and sends nothing to anyone else. It uses browser storage rather than cookies. We use all of this only to improve the site and to follow up with people who seem to want us to. We do not use advertising cookies, and we do not send your name, email or phone number to analytics. Apart from analytics, the only cookies this site sets are the session cookies that keep our own team signed in to the private admin area.',
      'You can block or delete cookies in your browser settings, or install Google’s opt-out browser add-on at tools.google.com/dlpage/gaoptout.',
    ],
  },
  {
    heading: 'Data we handle for our clients',
    paragraphs: [
      'Most of what we build runs on our clients’ own accounts, and the people using it are their customers, not ours. In that arrangement the client decides what is collected and why; we act on their instructions. Under India’s Digital Personal Data Protection Act, 2023 they are the Data Fiduciary and we are a Data Processor working for them.',
      'So if you reached this page after using a website, chatbot or ordering system we built for a business, your relationship is with that business. Their privacy policy governs your data, and a request to see or delete it should go to them — they can reach us if they need help acting on it.',
      'We do not take client data and reuse it as our own. We do not move one client’s customers to another client, and we do not use anyone’s contact details for our own marketing.',
    ],
  },
  {
    heading: 'Statistics we keep from our own work',
    paragraphs: [
      'Doing this work teaches us things: how long a build step takes, which wording gets more replies, where people give up on a form. We keep that, aggregated across all our projects and stripped of anything identifying a client, their staff or their customers.',
      'It is not personal data and it is not any client’s business data — it is a record of what we have learned. We use it to make the next build better, we do not sell it, and we do not attempt to work backwards from it to a person. The same commitment is written into our terms, where it is binding rather than merely stated.',
    ],
  },
  {
    heading: 'How long we keep it',
    paragraphs: [
      'We keep enquiries for as long as they are useful for the conversation or the working relationship they belong to, and delete them when they are not. You can ask us to delete yours sooner.',
    ],
  },
  {
    heading: 'Your choices',
    paragraphs: [
      'You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Email info@aitotech.in and we will action it.',
    ],
  },
  {
    heading: 'Security',
    paragraphs: [
      'Traffic to this site is encrypted in transit. Access to enquiry data requires an authenticated account, and permissions are enforced at the database level rather than only in the interface. No system is perfect, so if you believe you have found a security issue, please tell us at info@aitotech.in.',
    ],
  },
  {
    heading: 'Changes',
    paragraphs: [
      'If this policy changes we will update this page and the date below. Continued use of the site after a change means you accept the updated policy.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageIntro
        eyebrow="Legal"
        title="Privacy Policy"
        description="What we collect, why we collect it, and what you can ask us to do about it."
      />
      <LegalBody updated="13 December 2026" sections={sections} />
    </PageShell>
  );
}
