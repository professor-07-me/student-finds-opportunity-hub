import { Link } from 'react-router-dom';
import { daysUntil, fmtDate } from '../lib/dates';
import { typeOf } from '../lib/types';
import { DemoBadge } from './StatusChip';

export default function DeadlineLedger({ state, limit = 5 }) {
  const { data, loading, error, reload } = state;
  const rows = data
    .filter((o) => o.deadline && o.status !== 'flagged' && daysUntil(o.deadline) >= 0)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, limit);

  return (
    <section aria-labelledby="ledger-title" className="on-dark rounded-md bg-forest p-6 text-chalk lg:p-8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id="ledger-title" className="t-h2">Closing soonest</h2>
          <p className="mt-1 text-sm text-chalk/75">The next deadlines across every type.</p>
        </div>
        {data.some((o) => o.is_demo) && <DemoBadge />}
      </div>

      <div className="mt-5">
        {loading && (
          <div aria-busy="true" className="space-y-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-16 animate-pulse rounded-sm bg-white/10" />)}
          </div>
        )}
        {error && (
          <div role="alert" className="border-t border-white/15 pt-4">
            <p className="text-sm">Deadlines could not be loaded.</p>
            <button type="button" onClick={reload} className="btn btn-accent mt-3 h-9">Try again</button>
          </div>
        )}
        {!loading && !error && rows.length === 0 && (
          <p className="border-t border-white/15 pt-4 text-sm">No upcoming deadlines yet. New listings appear here as soon as they are published.</p>
        )}
        {!loading && !error && rows.length > 0 && (
          <ul>
            {rows.map((o) => {
              const d = daysUntil(o.deadline);
              return (
                <li key={o.id} className="border-t border-white/15">
                  <Link to={`/opportunities/${o.id}`} className="grid grid-cols-[4.25rem_1fr] gap-4 py-4 hover:bg-forest-700">
                    <div className={d <= 7 ? 'text-marigold' : ''}>
                      {d === 0 ? (
                        <span className="font-display text-2xl font-semibold leading-none">Today</span>
                      ) : (
                        <>
                          <span className="block font-display text-5xl font-semibold leading-none tabular-nums">{d}</span>
                          <span className="mt-1 block text-xs">{d === 1 ? 'day left' : 'days left'}</span>
                        </>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold leading-snug">{o.title}</p>
                      <p className="mt-0.5 text-sm text-chalk/75">{o.organization}</p>
                      <p className="text-sm text-chalk/75">{typeOf(o.type)?.singular}, closes {fmtDate(o.deadline)}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <Link to="/opportunities" className="mt-4 inline-block text-sm font-semibold text-marigold underline underline-offset-4">See all listings</Link>
    </section>
  );
}
