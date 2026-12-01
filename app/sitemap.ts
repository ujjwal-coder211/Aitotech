import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo/siteUrl';
import { industryDetails } from '@/data/industries';
import { catalogue } from '@/data/services';

/**
 * `lastModified` is a real date, not the build time.
 *
 * It used to be `new Date()`, so every page claimed to have changed the
 * moment the site was rebuilt -- including the privacy policy, which had
 * not. Google's own guidance is to send lastmod only when it is accurate,
 * and a sitemap that is always "just now" teaches a crawler to ignore the
 * field entirely. Bump these when the content behind them actually changes.
 */
const UPDATED = {
  /** Homepage, services and industries: the Califyai redesign. */
  content: new Date('2026-11-28'),
  /** Legal pages: the visitor-tracking disclosure. */
  legal: new Date('2026-11-28'),
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = UPDATED.content;

  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${siteUrl}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/industries`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/work`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/demos`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/privacy`, lastModified: UPDATED.legal, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/terms`, lastModified: UPDATED.legal, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const services: MetadataRoute.Sitemap = catalogue.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const industries: MetadataRoute.Sitemap = industryDetails.map((industry) => ({
    url: `${siteUrl}/industries/${industry.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...pages, ...services, ...industries];
}
