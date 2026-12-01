/**
 * The About page's content.
 *
 * The comparison below is the part to be careful with. Every promise in the
 * right-hand column is one the business already makes somewhere else on the
 * site — the FAQ, the process section — so this page restates commitments
 * rather than inventing new ones. If a promise changes, it changes in both
 * places or the site starts contradicting itself.
 */

/** The facts a search engine, an assistant or a cautious buyer looks for. */
export const companyFacts = [
  { label: 'Registered as', value: 'AITOTECH' },
  { label: 'Udyam registration', value: 'UDYAM-DL-11-0172534' },
  { label: 'Based in', value: 'New Delhi, India' },
  { label: 'Working with', value: 'Businesses across India' },
] as const;

/**
 * What hiring a technology vendor usually feels like, against what we commit
 * to instead. Left column is the common experience, not an accusation aimed
 * at anyone in particular.
 */
export const difference = [
  {
    usual: 'The price keeps moving once work has started',
    ours: 'Scope agreed in writing, then quoted — before anything begins',
  },
  {
    usual: 'Months of silence, then a surprise reveal',
    ours: 'You review it as it is built, not at the end',
  },
  {
    usual: 'The code and the accounts stay with the vendor',
    ours: 'Code, content and every account are yours, handed over in full',
  },
  {
    usual: 'Updates written in jargon',
    ours: 'Plain language — English, Hindi or Hinglish, whichever suits you',
  },
  {
    usual: 'Nobody answers once it has launched',
    ours: 'We stay on to fix what real use surfaces',
  },
] as const;

export const values = [
  {
    title: 'Say what it will cost',
    body: 'A written scope and a quote against it. If something is outside that scope, you hear about it before the work happens, not on the invoice.',
  },
  {
    title: 'Build in the open',
    body: 'Progress goes on a link you can open any day. No long silences, and nothing built past the point where you could still change your mind.',
  },
  {
    title: 'Leave you independent',
    body: 'Everything runs on your own accounts and numbers, and you get all of them. If you ever want another team to take over, nothing is held back.',
  },
  {
    title: 'Stay after launch',
    body: 'Software meets reality the week it ships, and that is usually when the real problems appear. We are still there for them.',
  },
] as const;
