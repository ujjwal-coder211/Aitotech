import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo/siteUrl';

/**
 * The AI crawlers are named explicitly, even though `*` already allows them.
 *
 * Two reasons. People increasingly ask an assistant for a recommendation
 * instead of searching, and a site that cannot be read cannot be recommended
 * — so being allowed is the floor, not an optimisation. And naming them means
 * the permission is a decision in this file rather than a side effect of the
 * wildcard, which someone could tighten later without realising what it costs.
 *
 * The same paths stay closed to everyone: the admin areas and the API. There
 * is nothing on those worth indexing and the admin ones need a login anyway.
 *
 * Being crawlable is necessary but nowhere near sufficient. An assistant
 * recommends a business it has seen corroborated in several places, so the
 * work that actually moves this is off-site — listings, a Google Business
 * Profile, and credits on the sites we build.
 */

const BLOCKED = ['/admin/', '/api/', '/products/outreach/admin'];

/** Assistants and AI search engines that respect robots.txt. */
const AI_CRAWLERS = [
  'GPTBot', // ChatGPT browsing and training
  'OAI-SearchBot', // ChatGPT Search
  'ChatGPT-User', // a person asking ChatGPT to open a page
  'ClaudeBot', // Claude
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Google-Extended', // Gemini grounding, separate from Googlebot
  'Applebot-Extended',
  'CCBot', // Common Crawl, which much training data comes from
  'Bingbot', // also feeds Copilot
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: BLOCKED },
      ...AI_CRAWLERS.map((userAgent) => ({ userAgent, allow: '/', disallow: BLOCKED })),
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
