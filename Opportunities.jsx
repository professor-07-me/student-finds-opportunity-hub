import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useOpportunities } from '../hooks/useOpportunities';
import { TYPES, typeOf } from '../lib/types';
import { daysUntil } from '../lib/dates';
import { byDeadline, trustOf } from '../lib/opportunity';
import DateBlock from '../components/DateBlock';
import StatusChip, { DemoBadge } from '../components/StatusChip';
import { Empty, ErrorState, Loading } from '../components/States';

export default function Opportunities() {
  const [params, setParams] = useSearchParams();
  const { data, loading, error, reload } = useOpportunities();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const type = params.get('type') || '';
  const q = params.get('q') || '';
  const closing = params.get('closing') || '';
  const showClosed = params.get('closed') === '1';

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };
  const hasFilters = type || q || closing || showClosed;

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return data
      .filter((o) => {
        if (type && o.type !== type) return false;
        if (!showClosed && trustOf(o) === 'expired') return false;
        if (closing) {
          if (!o.deadline) return false;
          const d = daysUntil(o.deadline);
          if (d < 0 || d > Number(closing)) return false;
        }
        if (needle && !`${o.title} ${o.organization} ${o.description}`.toLowerCase().includes(needle)) return false;
        return true;
      })
      .sort(byDeadline);
  }, [data, type, q, closing, showClosed]);

  const typeCounts = useMemo(() => {
    const c = {};
    data.forEach((o) => { if (trustOf(o) !== 'expired') c[o.type] = (c[o.type] || 0) + 1; });
    return c;
  }, [data]);

  const filters = (
    <div className="space-y-6">
      <div>
        <label htmlFor="q" className="t-label">Search</label>
        <input id="q" type="search" className="field mt-2" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Title or organization" />
      </div>
      <fieldset>
        <legend className="t-label">Type</legend>
        <div className="mt-2 space-y-1">
          {[{ id: '', label: 'All types' }, ...TYPES].map((t) => (
            <label key={t.id || 'all'} className="flex cursor-pointer items-center justify-between gap-3 py-1.5 text-sm">
              <span className="flex items-center gap-2.5">
                <input type="radio" name="type" className="h-4 w-4 accent-forest" checked={type === t.id} onChange={() => set('type', t.id)} />
                {t.label}
              </span>
              {t.id && <span className="t-meta tabular-nums">{typeCounts[t.id] || 0}</span>}
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="closing" className="t-label">Closing within</label>
        <select id="closing" className="field mt-2" value={closing} onChange={(e) => set('closing', e.target.value)}>
          <option value="">Any time</option>
          <option value="7">7 days</option>
          <option value="14">14 days</option>
          <option value="30">30 days</option>
        </select>
      </div>
      <label className="flex cursor-pointer items-center gap-2.5 text-sm">
        <input type="checkbox" className="h-4 w-4 accent-forest" checked={showClosed} onChange={(e) => set('closed', e.target.checked ? '1' : '')} />
        Include closed listings
      </label>
      {hasFilters && (
        <button type="button" className="btn btn-ghost h-9" onClick={() => setParams({}, { replace: true })}>Clear filters</button>
      )}
    </div>
  );

  return (
    <div className="wrap grid gap-10 py-10 lg:grid-cols-12 lg:py-14">
      <aside className="lg:col-span-3" aria-label="Filters">
        <button type="button" className="btn btn-ghost w-full lg:hidden" aria-expanded={filtersOpen} aria-controls="filters" onClick={() => setFiltersOpen((v) => !v)}>
          <SlidersHorizontal size={16} aria-hidden="true" /> Filters
        </button>
        <div id="filters" className={`${filtersOpen ? 'mt-5 block' : 'hidden'} lg:sticky lg:top-24 lg:block`}>{filters}</div>
      </aside>

      <section className="lg:col-span-9" aria-labelledby="list-title">
        <h1 id="list-title" className="t-h1">{type ? typeOf(type)?.label : 'All opportunities'}</h1>
        <p className="t-meta mt-2" aria-live="polite">
          {loading ? 'Loading' : error ? '' : `${results.length} ${results.length === 1 ? 'listing' : 'listings'}, soonest deadline first`}
        </p>

        <div className="mt-6">
          {loading && <Loading />}
          {error && <ErrorState onRetry={reload} />}
          {!loading && !error && results.length === 0 && (
            <Empty title="No listings match these filters" action={hasFilters ? <button type="button" className="btn btn-primary mt-5" onClick={() => setParams({}, { replace: true })}>Clear filters</button> : null}>
              {hasFilters ? 'Try a broader keyword, another type or a longer deadline window.' : 'Listings will appear here once they are published.'}
            </Empty>
          )}
          {!loading && !error && results.length > 0 && (
            <ul className="border-b border-line">
              {results.map((o) => (
                <li key={o.id} className="border-t border-line">
                  <Link to={`/opportunities/${o.id}`} className="group grid gap-x-6 gap-y-3 py-5 sm:grid-cols-[6.5rem_1fr_auto]">
                    <DateBlock deadline={o.deadline} />
                    <div>
                      <h2 className="t-h3 group-hover:text-forest">{o.title}</h2>
                      <p className="t-meta">{o.organization}, {typeOf(o.type)?.singular}</p>
                      <p className="t-body mt-1.5 line-clamp-2 text-ink-soft">{o.description}</p>
                    </div>
                    <div className="flex flex-wrap items-start gap-2 sm:flex-col sm:items-end">
                      <StatusChip o={o} />
                      {o.is_demo && <DemoBadge />}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
