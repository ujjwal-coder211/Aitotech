-- ═══════════════════════════════════════════════════════════════════
--  Visitor tracking: who is on the site before they fill the form
--
--  Run this in: Supabase Dashboard -> SQL Editor -> New query -> Run
--
--  Until now the site learned nothing about a visitor until they
--  submitted the form. Someone who read the pricing page three times
--  over a week and never got in touch was invisible. This records the
--  visit itself, so a returning visitor can be recognised and followed
--  up before they ever type their name.
--
--  Two deliberate limits on what this collects:
--
--  * No IP address and no device fingerprint. The visitor is a random
--    id generated in their own browser -- it identifies a browser
--    across visits and nothing else, and it cannot be joined to any
--    person until they choose to tell us who they are.
--  * Insert-only. The table is append-only and every read goes
--    through the views below, so the public anon key can add a row
--    but can never alter or delete one that is already there.
--
--  NOTE: this is NOT `public.prospects`. That table is the outbound
--  side -- businesses scraped from Maps and scored for cold outreach.
--  These are inbound visitors to aitotech.in. Two different things
--  that would have collided on a shared name, which is the mistake
--  that broke the contact form once already.
-- ═══════════════════════════════════════════════════════════════════

create table if not exists public.web_events (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),

  -- random, browser-generated, no personal data in either
  visitor_id   text not null,          -- survives across visits (localStorage)
  session_id   text not null,          -- one visit (sessionStorage)

  kind         text not null,          -- pageview | dwell | cta | form_start | form_submit
  path         text not null,
  seconds      integer,                -- for kind = 'dwell'

  -- first-touch acquisition, carried from lib/attribution.ts
  utm_source   text,
  utm_medium   text,
  utm_campaign text,
  referrer     text,

  device       text,                   -- mobile | tablet | desktop
  meta         jsonb not null default '{}'::jsonb
);

create index if not exists web_events_visitor_idx on public.web_events (visitor_id, created_at desc);
create index if not exists web_events_session_idx on public.web_events (session_id);
create index if not exists web_events_created_idx on public.web_events (created_at desc);

alter table public.web_events enable row level security;

-- The site writes these with the public anon key, so insert has to be open.
-- Nothing else is: no select, no update, no delete for anon, which is why
-- the table is append-only rather than merely "write-mostly".
drop policy if exists "anyone can record a web event" on public.web_events;
create policy "anyone can record a web event"
  on public.web_events for insert
  to anon, authenticated
  with check (true);

drop policy if exists "authenticated can read web events" on public.web_events;
create policy "authenticated can read web events"
  on public.web_events for select
  to authenticated
  using (true);

comment on table public.web_events is
  'Append-only log of anonymous visits to aitotech.in. Not public.prospects, which is outbound cold-outreach data.';


-- ─── One row per visitor, with an intent score ───
--
-- The score is a judgement, not a measurement, and it is written here in
-- SQL rather than hidden in application code so it can be argued with:
--
--   every distinct visit after the first   +25   (coming back is the signal)
--   each /contact view                     +20
--   each /services or /services/* view      +6
--   each /demos view                        +8
--   every 60s of measured dwell             +2   (capped at 20)
--   starting the form without sending it   +15
--
-- Capped at 100. 'hot' at 60, 'warm' at 30.
create or replace view public.web_visitors
with (security_invoker = true) as
select
  e.visitor_id,
  min(e.created_at)                                              as first_seen,
  max(e.created_at)                                              as last_seen,
  count(distinct e.session_id)::int                              as visit_count,
  count(*) filter (where e.kind = 'pageview')::int               as page_views,
  coalesce(sum(e.seconds) filter (where e.kind = 'dwell'), 0)::int as total_seconds,
  (array_agg(e.utm_source  order by e.created_at) filter (where e.utm_source  is not null))[1] as first_source,
  (array_agg(e.utm_medium  order by e.created_at) filter (where e.utm_medium  is not null))[1] as first_medium,
  (array_agg(e.referrer    order by e.created_at) filter (where e.referrer    is not null))[1] as first_referrer,
  (array_agg(e.device      order by e.created_at) filter (where e.device      is not null))[1] as device,
  (array_agg(distinct e.path))                                   as paths,
  least(
    100,
      (greatest(count(distinct e.session_id)::int - 1, 0) * 25)
    + (count(*) filter (where e.kind = 'pageview' and e.path = '/contact')::int * 20)
    + (count(*) filter (where e.kind = 'pageview' and e.path like '/services%')::int * 6)
    + (count(*) filter (where e.kind = 'pageview' and e.path like '/demos%')::int * 8)
    + least(coalesce(sum(e.seconds) filter (where e.kind = 'dwell'), 0)::int / 60 * 2, 20)
    + (count(*) filter (where e.kind = 'form_start')::int * 15)
  )::int                                                         as intent_score,
  bool_or(e.kind = 'form_submit')                                as converted
from public.web_events e
group by e.visitor_id;

comment on view public.web_visitors is
  'One row per browser, with a visit count and an intent score. security_invoker, so only an authenticated admin can read it.';


-- ─── The ones worth a human looking at ───
create or replace view public.web_visitors_of_interest
with (security_invoker = true) as
select *,
  case
    when intent_score >= 60 then 'hot'
    when intent_score >= 30 then 'warm'
    else 'cold'
  end as tier
from public.web_visitors
where converted = false          -- they never got in touch; that is the point
  and (visit_count >= 2 or intent_score >= 30)
order by intent_score desc, last_seen desc;

comment on view public.web_visitors_of_interest is
  'Returning or high-intent visitors who have NOT filled the form. The follow-up list.';
