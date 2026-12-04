/**
 * Everything AitoTech has shipped that somebody can open.
 *
 * Two kinds, and they are not the same claim. A product is ours — we decided
 * what it should be and we carry it. Client work was somebody else's problem
 * and their money, which is the harder thing to do well.
 *
 * Every line here is either visible on the live site or true of the
 * repository it was built from. Nothing is inferred and no outcome is
 * claimed: we do not know what these did for anyone's revenue, so we do not
 * say. The screenshots are of the real sites, taken from the live versions.
 *
 * Screenshot filenames carry a suffix (hukumkar-en, not hukumkar). Replacing
 * an image at the same path does not work: the Next image optimizer and the
 * browser both keep serving the old bytes. The logo hit this once already.
 * Rename on every screenshot change.
 *
 * Rule for adding an entry: it is live, the link works, and — for client
 * work — the client has agreed to be named.
 */

export interface WorkItem {
  slug: string;
  kind: 'product' | 'client';
  client: string;
  /** Only on a product: the one line that says what it is. */
  tagline?: string;
  domain: string;
  href: string;
  image?: string;
  sector: string;
  year: string;
  /** One line: the actual problem, not the deliverable. */
  problem: string;
  approach: string[];
  built: string[];
  stack: string[];
}

export const work: WorkItem[] = [
  {
    slug: 'hukumkar',
    kind: 'product',
    client: 'Hukumkar',
    tagline: 'स्कैन करो, हुकुम करो',
    domain: 'hukumkar.com',
    href: 'https://hukumkar.com',
    image: '/images/work/hukumkar-en.webp',
    sector: 'Our product · QR menu and table ordering',
    year: '2026',
    problem:
      'A cafe owner pays a delivery platform a cut of every order, and the customer has to install an app to place one. Both are solvable with a QR code on the table — but only if the system is simple enough that a counter staffer learns it in an afternoon, and written in the language the staff actually speak.',
    approach: [
      'Hindi first, with English alongside — the staff using it all day are the ones who have to understand it',
      'No app for the customer: a QR code, a phone camera and a menu that turns like a book',
      'Four connected screens — customer, counter, kitchen and owner — so an order moves without anyone shouting',
      'The first order from a table waits for counter approval, which stops fake orders without OTPs or codes',
    ],
    built: [
      'Payments go straight to the owner’s UPI — no commission taken',
      'GST-ready bills with 80mm KOT and bill printing',
      'WhatsApp billing, stamp cards and an offer engine the owner edits',
      'Alerts when the internet drops, and automatic reconnection',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'WhatsApp Business API', 'UPI', 'Vercel'],
  },
  {
    slug: 'safe-ace-solutions',
    kind: 'client',
    client: 'Safe Ace Solutions',
    domain: 'safeacesolutions.com',
    href: 'https://safeacesolutions.com',
    image: '/images/work/safe-ace-solutions.webp',
    sector: 'IT services · Rohini, Delhi',
    year: '2026',
    problem:
      'One website had to serve two buyers who want opposite things. A local business looking for a website needs plain language and a price conversation. An enterprise buyer evaluating SAP and Azure migration work needs to see depth and specifics. Write for one and you lose the other.',
    approach: [
      'Separate tracks through the same site, so neither audience has to read past content meant for the other',
      'A comparison of the usual vendor experience against theirs, which answers the objection before it is raised',
      'Service pages deep enough for enterprise scrutiny, with an entry path simple enough for a first-time buyer',
      'Structured data and SEO set up at build time rather than added afterwards',
    ],
    built: [
      'Static HTML with a Python build step — no CMS to maintain, no framework to upgrade',
      'Organization, ProfessionalService and FAQPage structured data',
      'Security headers, sitemap and robots configured at the edge',
      'Deployed on Cloudflare Pages',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Cloudflare Pages'],
  },
  {
    slug: 'fifdred-infotech',
    kind: 'client',
    client: 'Fifdred Infotech',
    domain: 'fifdredinfotech.com',
    href: 'https://fifdredinfotech.com',
    image: '/images/work/fifdred-infotech.webp',
    sector: 'Technology company · New Delhi',
    year: '2026',
    problem:
      'A technology company whose website looked like a brochure. For a business selling engineering work, a flat page of services undersells it — the site has to feel like the front door of a real operation, or the first impression works against the pitch.',
    approach: [
      'Capability pillars instead of a services list, so the work reads as a system rather than a menu',
      'A delivery dashboard section that shows how projects are actually run',
      'System-level language throughout, matched to the technical buyer it is written for',
      'Depth layered into the page so it rewards scrolling instead of ending at the fold',
    ],
    built: [
      'Static HTML with a Python build step and custom CSS — no page builder',
      'Separate pages for home, about, services, contact and privacy',
      'Sitemap, robots and share images configured',
      'Deployed on Vercel',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Vercel'],
  },
];

export const products = work.filter((w) => w.kind === 'product');
export const clientWork = work.filter((w) => w.kind === 'client');
