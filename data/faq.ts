/**
 * Homepage FAQ.
 *
 * These answer what someone actually asks before enquiring, and they are
 * deliberately conservative: where the honest answer depends on the project
 * — price, timeline — it says so and points at the consultation, rather than
 * inventing a number the business would then be held to.
 *
 * Edit freely. Anything added here is also published as FAQPage structured
 * data, so it has to stay true.
 */
export interface FaqItem {
  q: string;
  a: string;
}

export const faqs: FaqItem[] = [
  {
    q: 'What exactly does AitoTech build?',
    a: 'Three connected things: your online presence (business websites, landing pages, e-commerce), the software your business runs on (web and mobile apps, custom software, CRM and ERP), and the automation that sits behind both (AI chatbots, WhatsApp automation, AI voice agents, process automation and API integrations). Twelve services in all, and because one team builds them, they are designed to work together rather than be bolted on later.',
  },
  {
    q: 'How much does a project cost?',
    a: 'It depends on what you actually need, which is why we do not publish a price list. The free consultation exists to work that out: we map the requirement with you first, then quote against an agreed scope. You will not get an invoice for something that was never discussed.',
  },
  {
    q: 'How long does it take?',
    a: 'A landing page and a custom ERP are not the same job, so the honest answer is that we tell you after the scoping call, not before it. What we can commit to is that you get the timeline in writing with the quote, before any work starts.',
  },
  {
    q: 'Do I own what you build?',
    a: 'Yes. The code, the content and the accounts are yours. We will hand over repository access and every credential involved, and nothing is held hostage if you later want another team to take it on.',
  },
  {
    q: 'Do you only work with businesses in Delhi?',
    a: 'No. We are based in Delhi and work with businesses across India. Nearly all of the work happens over calls, WhatsApp and shared previews, so where you are does not change how the project runs.',
  },
  {
    q: 'What happens after the site or app goes live?',
    a: 'Launch is a step, not the end of it. We stay on to fix what surfaces in real use, and you can keep us on for changes and improvements afterwards. If you would rather run it yourself, you can — see the previous answer about ownership.',
  },
  {
    q: 'Can you automate things on WhatsApp for my business?',
    a: 'Yes, and it is one of the things we are asked for most: answering enquiries instantly, qualifying them, following up without anyone having to remember, and putting the whole conversation somewhere you can see it. SalesConnect, which you can look at from the homepage, is our own product doing exactly this.',
  },
  {
    q: 'How do I start?',
    a: 'Book the free 30-minute consultation. We spend it on your business rather than on a sales pitch, and you leave with a clear recommendation of what to build first — whether or not you go ahead with us.',
  },
];
