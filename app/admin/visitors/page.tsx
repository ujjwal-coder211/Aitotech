import { createClient, isSupabaseConfigured } from '@/lib/supabase/server';
import AdminBar from '../AdminBar';

export const dynamic = 'force-dynamic';

/**
 * The follow-up list: people on the site who have not filled the form.
 *
 * This is the half of the funnel the business could not see before. A form
 * submission announces itself; somebody who read the pricing three times over
 * a week and left never did. These are those visitors, scored.
 *
 * Nobody here has a name — a visitor is a random id their own browser
 * generated, and there is no way to turn one back into a person. What it is
 * good for is the shape of the demand: which source sends people who keep
 * coming back, which pages they read before enquiring, and how many get close
 * and then leave.
 */

interface Visitor {
  visitor_id: string;
  first_seen: string;
  last_seen: string;
  visit_count: number;
  page_views: number;
  total_seconds: number;
  first_source: string | null;
  first_medium: string | null;
  device: string | null;
  paths: string[] | null;
  intent_score: number;
  tier: string;
}

const TIER_STYLE: Record<string, string> = {
  hot: 'bg-red-500/15 text-red-300 border-red-500/30',
  warm: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  cold: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
};

function when(iso: string): string {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 60) return `${Math.max(mins, 1)}m ago`;
  if (mins < 60 * 24) return `${Math.round(mins / 60)}h ago`;
  return `${Math.round(mins / 1440)}d ago`;
}

export default async function VisitorsPage() {
  if (!isSupabaseConfigured()) {
    return (
      <>
        <AdminBar active="visitors" />
        <p className="glass rounded-2xl p-6 text-sm text-slate-400">
          Supabase is not configured, so there is nothing to show.
        </p>
      </>
    );
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('web_visitors_of_interest')
    .select('*')
    .limit(100);

  const list = (data ?? []) as Visitor[];
  const hot = list.filter((v) => v.tier === 'hot').length;
  const returning = list.filter((v) => v.visit_count >= 2).length;

  return (
    <>
      <AdminBar active="visitors" />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Worth a follow-up" value={list.length} />
        <Stat label="Hot" value={hot} accent />
        <Stat label="Came back" value={returning} />
        <Stat
          label="Avg intent"
          value={list.length ? Math.round(list.reduce((a, v) => a + v.intent_score, 0) / list.length) : 0}
        />
      </div>

      {error ? (
        <p className="glass rounded-2xl p-6 text-sm text-red-300">
          Could not load visitors: {error.message}. Run supabase/migrations/002_web_visitors.sql
          if you have not yet.
        </p>
      ) : list.length === 0 ? (
        <p className="glass rounded-2xl p-8 text-center text-slate-500">
          No one yet. Returning visitors and people reading like they are about to enquire will
          appear here — the ones who never fill the form.
        </p>
      ) : (
        <div className="space-y-3">
          {list.map((v) => (
            <div key={v.visitor_id} className="glass rounded-2xl p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${
                    TIER_STYLE[v.tier] ?? TIER_STYLE.cold
                  }`}
                >
                  {v.tier} · {v.intent_score}
                </span>
                <span className="text-sm font-medium text-slate-200">
                  {v.visit_count} {v.visit_count === 1 ? 'visit' : 'visits'} · {v.page_views} pages
                </span>
                {v.first_source && (
                  <span className="text-sm text-slate-400">
                    from {v.first_source}
                    {v.first_medium ? ` (${v.first_medium})` : ''}
                  </span>
                )}
                {v.device && <span className="text-sm text-slate-500">{v.device}</span>}
                <span className="ml-auto text-xs text-slate-500">last seen {when(v.last_seen)}</span>
              </div>

              {v.paths && v.paths.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {v.paths.slice(0, 10).map((p) => (
                    <span
                      key={p}
                      className="rounded-md bg-slate-800/60 px-2 py-1 font-mono text-[11.5px] text-slate-400"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              )}

              <p className="mt-3 text-xs text-slate-600">
                {Math.round(v.total_seconds / 60)} min on site · id {v.visitor_id.slice(0, 8)}…
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function Stat({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className="glass rounded-2xl p-4">
      <p className="text-xs uppercase tracking-wide text-slate-500">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${accent ? 'text-cyan-400' : 'text-white'}`}>
        {value}
      </p>
    </div>
  );
}
