/**
 * Client work, in full.
 *
 * The homepage shows these as cards; this is the longer version. Every line
 * is either visible on the live site or true of the repository it was built
 * from — nothing here is inferred, and no outcome is claimed. We do not know
 * what these sites did for the clients' revenue, so we do not say.
 *
 * The rule for adding a project: it is live, the link works, and the client
 * has agreed to be named. A case study whose link is dead is worse than no
 * case study.
 */

export interface WorkItem {
  slug: string;
  client: string;
  domain: string;
  href: string;
  sector: string;
  year: string;
  /** One line: the actual problem, not the deliverable. */
  problem: string;
  /** What was done about it. */
  approach: string[];
  /** Verifiable build facts. */
  built: string[];
  stack: string[];
}

export const work: WorkItem[] = [
  {
    slug: 'safe-ace-solutions',
    client: 'Safe Ace Solutions',
    domain: 'safeacesolutions.com',
    href: 'https://safeacesolutions.com',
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
    client: 'Fifdred Infotech',
    domain: 'fifdredinfotech.com',
    href: 'https://fifdredinfotech.com',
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
