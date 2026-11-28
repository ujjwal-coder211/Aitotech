import type { Metadata } from 'next';
import { faqs } from '@/data/faq';
import CxShell from '@/components/cx/CxShell';
import CxHero from '@/components/cx/CxHero';
import ProblemSection from '@/components/ap/ProblemSection';
import GrowthSection from '@/components/ap/GrowthSection';
import IndustriesSection from '@/components/ap/IndustriesSection';
import FeaturedSection from '@/components/ap/FeaturedSection';
import WhySection from '@/components/ap/WhySection';
import ProcessSection from '@/components/ap/ProcessSection';
import BuildPicker from '@/components/cx/BuildPicker';
import StackMarquee from '@/components/cx/StackMarquee';
import FaqSection from '@/components/cx/FaqSection';
import FinalCta from '@/components/ap/FinalCta';

export const metadata: Metadata = {
  title: 'Digital Solutions, AI Automation & Custom Technology',
  description:
    'AitoTech helps businesses grow through digital solutions, AI automation and custom technology — websites, web and mobile apps, custom software, AI chatbots, WhatsApp automation and AI voice agents. Book a free consultation.',
  alternates: { canonical: '/' },
};

/**
 * FAQPage structured data, generated from data/faq.ts rather than written out
 * again, so the markup and the page can never disagree. Google will not show
 * an answer it cannot find on the page.
 */
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function HomePage() {
  return (
    <CxShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <CxHero />
      <StackMarquee />
      <ProblemSection />
      <BuildPicker />
      <GrowthSection />
      <IndustriesSection />
      <FeaturedSection />
      <WhySection />
      <ProcessSection />
      <FaqSection />
      <FinalCta />
    </CxShell>
  );
}
