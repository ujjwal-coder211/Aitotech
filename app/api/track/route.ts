import { NextRequest, NextResponse } from 'next/server';
import { clientIp, rateLimit } from '@/lib/rate-limit';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/server';
import { sendToIngest } from '@/lib/ingest';

/**
 * Records one anonymous visit event, and raises a flag when a visitor starts
 * to look like a lead.
 *
 * The flag is the point of this endpoint. Writing page views to a table is
 * only useful if somebody is told; otherwise it is a log nobody reads. So
 * when a visitor crosses a threshold — they came back, or they spent the
 * visit on the pages people read right before enquiring — the business OS
 * gets an event and can reach out on WhatsApp like it does for a form fill.
 *
 * Nothing here is allowed to be slow or loud. The browser fires this with
 * sendBeacon and ignores the response, so every failure is swallowed and the
 * route always answers 204.
 */

const KINDS = new Set(['pageview', 'dwell', 'cta', 'form_start', 'form_submit']);
const DEVICES = new Set(['mobile', 'tablet', 'desktop']);

/** Raise a flag at these, and only once each per visitor per day. */
const RETURNING_AT = 2; // distinct visits
const HOT_AT = 60; // intent score out of 100

function str(v: unknown, max: number): string | undefined {
  if (typeof v !== 'string') return undefined;
  const t = v.trim().slice(0, max);
  return t || undefined;
}

export async function POST(request: NextRequest) {
  // Generous: a real visit fires a handful of these per page. Tight enough
  // that the public anon key cannot be used to flood the table from here.
  if (!rateLimit(`track:${clientIp(request)}`, 120, 10 * 60 * 1000)) {
    return new NextResponse(null, { status: 204 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return new NextResponse(null, { status: 204 });
  }

  const visitor_id = str(body.visitor_id, 64);
  const session_id = str(body.session_id, 64);
  const kind = str(body.kind, 20);
  const path = str(body.path, 300);

  if (!visitor_id || !session_id || !kind || !path || !KINDS.has(kind)) {
    return new NextResponse(null, { status: 204 });
  }

  const device = str(body.device, 10);
  const secondsRaw = typeof body.seconds === 'number' ? Math.round(body.seconds) : undefined;
  // Cap it: a tab left open overnight is not six hours of reading.
  const seconds =
    secondsRaw !== undefined && secondsRaw > 0 ? Math.min(secondsRaw, 1800) : undefined;

  if (!isSupabaseConfigured()) return new NextResponse(null, { status: 204 });

  try {
    const supabase = await createClient();

    const { error } = await supabase.from('web_events').insert({
      visitor_id,
      session_id,
      kind,
      path,
      seconds,
      device: device && DEVICES.has(device) ? device : null,
      utm_source: str(body.utm_source, 200) ?? null,
      utm_medium: str(body.utm_medium, 200) ?? null,
      utm_campaign: str(body.utm_campaign, 200) ?? null,
      referrer: str(body.referrer, 300) ?? null,
    });

    if (error) {
      console.error('web_events insert failed:', error.message);
      return new NextResponse(null, { status: 204 });
    }

    // Only a page view can push someone over a threshold, and checking on
    // every dwell ping would triple the reads for nothing.
    if (kind === 'pageview') {
      await maybeFlag(visitor_id);
    }
  } catch (e) {
    console.error('track failed:', e);
  }

  return new NextResponse(null, { status: 204 });
}

/**
 * Tell the business OS when a visitor becomes interesting.
 *
 * Deduped on visitor + reason + day, so somebody reading ten pages on their
 * third visit produces one notification rather than ten. The ingest service
 * already dedupes on the key it is given; this just makes the key stable.
 */
async function maybeFlag(visitorId: string): Promise<void> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('web_visitors')
    .select('visit_count, page_views, intent_score, first_source, first_medium, paths, converted')
    .eq('visitor_id', visitorId)
    .maybeSingle();

  if (error || !data) return;
  if (data.converted) return; // already enquired — the form handles those

  const visits = Number(data.visit_count ?? 0);
  const score = Number(data.intent_score ?? 0);

  const reason = score >= HOT_AT ? 'high_intent' : visits >= RETURNING_AT ? 'returning' : null;
  if (!reason) return;

  const day = new Date().toISOString().slice(0, 10);
  const paths = Array.isArray(data.paths) ? (data.paths as string[]) : [];

  const summary =
    reason === 'high_intent'
      ? `A visitor has not got in touch but is reading like someone about to: intent ${score}/100 across ${visits} visit(s). Pages: ${paths.slice(0, 8).join(', ')}`
      : `A visitor is back for visit ${visits}. Intent ${score}/100. Pages: ${paths.slice(0, 8).join(', ')}`;

  await sendToIngest({
    name: '',
    email: '',
    company: '',
    message: summary,
    summary,
    type: `website.visitor_${reason}`,
    anonymous: true,
    // One notification per visitor, per reason, per day — not one per page.
    dedupeKey: `visitor:${visitorId}:${reason}:${day}`,
    label: `${visitorId}:${reason}:${day}`,
    utm_source: (data.first_source as string) ?? undefined,
    utm_medium: (data.first_medium as string) ?? undefined,
  });
}
