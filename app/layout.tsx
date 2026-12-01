import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Manrope } from 'next/font/google';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import JsonLdScript from '@/components/seo/JsonLdScript';
import Analytics from '@/components/analytics/Analytics';
import VisitorTracker from '@/components/cx/VisitorTracker';
import { site } from '@/data/siteContent';
import { catalogue, serviceGroups } from '@/data/services';
import './globals.css';

/**
 * Organization + WebSite structured data — tells Google that spelling
 * variants ("Aito Tech", "Aitotech") all mean this one brand, so typo
 * searches auto-correct to aitotech.in.
 */
const orgJsonLd = [
  {
    '@context': 'https://schema.org',
    // ProfessionalService, not plain Organization. It is a LocalBusiness
    // subtype, so it inherits everything Organization had while also telling
    // a search engine -- or an assistant answering "who builds websites in
    // Delhi" -- that this is a real business, in a real place, serving a
    // defined area. The @id is unchanged, so anything referencing it still
    // resolves.
    '@type': 'ProfessionalService',
    '@id': `${site.website}/#organization`,
    name: site.name,
    alternateName: ['Aito Tech', 'Aitotech', 'AITOTECH', 'AitoTech India'],
    url: site.website,
    logo: `${site.website}/images/logo-mark-v2.png`,
    email: site.email,
    // Plain prose, because this is the sentence an assistant repeats when
    // somebody asks what this company is. Hero copy does not survive being
    // quoted out of context; this does.
    description:
      'AitoTech builds websites, web and mobile applications, custom software and AI automation for businesses in India. Based in Delhi, serving clients nationwide. Registered as AITOTECH, Udyam UDYAM-DL-11-0172534.',
    foundingDate: '2026',
    legalName: site.legal.legalName,
    // No `telephone` here on purpose. Structured data is not visible to a
    // reader, but it is plain text in the page source and harvesters read it
    // as readily as a footer. Email and the WhatsApp link reach the same
    // business without publishing the line that gets the spam calls.
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'B-39, UGF, Gali No 1, Subhash Park Ext., Bindapur Matiyala Road, Uttam Nagar',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110059',
      addressCountry: 'IN',
    },
    areaServed: { '@type': 'Country', name: 'India' },
    // What an assistant needs to answer "what do they actually do", generated
    // from the catalogue so it cannot drift from the services the site sells.
    knowsAbout: serviceGroups.map((g) => g.label),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: [...catalogue]
        .sort((a, b) => a.order - b.order)
        .map((s) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.title,
            description: s.short,
            url: `${site.website}/services/${s.slug}`,
          },
        })),
    },
    hasMap: site.googleMapsUrl,
    // Every official profile, so the separate accounts resolve to one entity
    // rather than looking like several businesses with a similar name.
    sameAs: [
      site.social.linkedin,
      site.social.instagram,
      site.social.youtube,
      site.social.facebook,
      site.social.x,
    ].filter(Boolean),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.website}/#website`,
    name: site.name,
    alternateName: 'Aito Tech',
    url: site.website,
    publisher: { '@id': `${site.website}/#organization` },
  },
];

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

/** Heading face for the new light "automation platform" design system. */
const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.website),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description:
    'AitoTech builds websites, mobile apps, AI tools, and workflow automation for small businesses and enterprises. Based in Delhi, India.',
  keywords: [
    'AitoTech',
    'website development',
    'mobile apps',
    'AI automation',
    'workflow automation',
    'AI chatbot',
    'Delhi',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: site.website,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description:
      'Websites, apps, AI tools, and workflow automation — engineered end to end for businesses of every size.',
    images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'AitoTech — AI · Automation · Development' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | ${site.tagline}`,
    description:
      'Websites, apps, AI tools, and workflow automation — engineered end to end for businesses of every size.',
    images: ['/images/og.png'],
  },
  // Search Console (Google) and Bing Webmaster Tools both verify by meta tag.
  // Bing's is `msvalidate.01`, and it also covers Copilot and DuckDuckGo,
  // which both take their index from Bing -- so one code buys three.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
  // Meta Business Settings → Brand safety → Domains → "Meta-tag verification"
  // gives a code; set it as FACEBOOK_DOMAIN_VERIFICATION on Vercel and redeploy.
  ...(process.env.FACEBOOK_DOMAIN_VERIFICATION
    ? { other: { 'facebook-domain-verification': process.env.FACEBOOK_DOMAIN_VERIFICATION } }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${manrope.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">
        <JsonLdScript data={orgJsonLd} />
        {/* Pages bring their own chrome and their own <main>. */}
        <div className="flex-1">{children}</div>
        <FloatingWhatsApp />
        <Analytics />
        {/* Site-wide on purpose: a visitor who only ever reads the demos and
            the industry pages is exactly the one worth noticing. */}
        <VisitorTracker />
      </body>
    </html>
  );
}
