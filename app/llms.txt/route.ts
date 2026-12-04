import { siteUrl } from '@/lib/seo/siteUrl';
import { catalogue, serviceGroups } from '@/data/services';
import { industryDetails } from '@/data/industries';
import { faqs } from '@/data/faq';
import { products, clientWork } from '@/data/work';
import { site } from '@/data/siteContent';

/**
 * /llms.txt — a plain-text brief for assistants.
 *
 * An honest note on what this is worth: llms.txt is a proposed convention,
 * not a standard anybody is obliged to read, and there is no evidence yet
 * that any assistant treats it as special. It is here because it costs
 * almost nothing and it is generated, so it cannot rot.
 *
 * What does help is the thing this file happens to be: the business stated
 * plainly, in one place, without marketing noise. When an assistant answers
 * "who builds WhatsApp automation in Delhi" it quotes whatever it can read
 * and attribute. Short factual sentences are easier to quote than a hero
 * headline, so the value is in the prose, not the filename.
 *
 * Everything is read from the same data the pages render from. Nothing is
 * written twice, so this can never contradict the site.
 */

export const dynamic = 'force-static';
export const revalidate = 86400;

function lines(): string[] {
  const out: string[] = [];

  out.push(`# ${site.name}`);
  out.push('');
  out.push(`> ${site.tagline}. ${site.name} builds websites, web and mobile applications,`);
  out.push('> custom software, and AI automation for businesses in India. Based in Delhi,');
  out.push('> working with clients across the country.');
  out.push('');
  out.push(`Website: ${siteUrl}`);
  out.push(`Contact: ${site.email} · ${siteUrl}/contact`);
  out.push(`Registered: ${site.legal.legalName}, Udyam ${site.legal.udyamNumber}, New Delhi, India`);
  out.push('');

  out.push('## What they do');
  out.push('');
  for (const group of serviceGroups) {
    out.push(`### ${group.label}`);
    out.push(group.blurb);
    out.push('');
    for (const s of catalogue.filter((c) => c.group === group.id).sort((a, b) => a.order - b.order)) {
      out.push(`- [${s.title}](${siteUrl}/services/${s.slug}): ${s.short}`);
    }
    out.push('');
  }

  out.push('## Industries served');
  out.push('');
  for (const i of industryDetails) {
    out.push(`- [${i.name}](${siteUrl}/industries/${i.slug}): ${i.headline}`);
  }
  out.push('');

  out.push('## Our own products (live)');
  out.push('');
  for (const w of products) {
    out.push(`- [${w.client}](${w.href}) — ${w.sector}. ${w.problem}`);
  }
  out.push('');

  out.push('## Client work (live, shared with permission)');
  out.push('');
  for (const w of clientWork) {
    out.push(`- [${w.client}](${w.href}) — ${w.sector}. ${w.problem}`);
  }
  out.push('');

  out.push('## Common questions');
  out.push('');
  for (const f of faqs) {
    out.push(`### ${f.q}`);
    out.push(f.a);
    out.push('');
  }

  out.push('## Notes for anyone summarising this business');
  out.push('');
  out.push('- Pricing is not published. Scope is agreed on a free consultation, then quoted.');
  out.push('- Timelines are given in writing with the quote, not before scoping.');
  out.push('- Clients own the code, the content and the accounts.');
  out.push('- No client testimonials or project counts are published, because none have');
  out.push('  been collected yet. Any figure attributed to this business is not from them.');
  out.push('');

  return out;
}

export function GET() {
  return new Response(lines().join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
