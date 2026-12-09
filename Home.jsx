import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import DeadlineLedger from '../components/DeadlineLedger';
import { useOpportunities } from '../hooks/useOpportunities';
import { TYPES } from '../lib/types';
import { isoIn, fmtDate, relLabel } from '../lib/dates';
import { trustOf } from '../lib/opportunity';

const ANATOMY = [
  ['Title', 'Example Merit Scholarship', 'What it is, in the organization\u2019s own words.'],
  ['Organization', 'Example Foundation', 'Who runs it and who you would apply to.'],
  ['Deadline', `${fmtDate(isoIn(36))}, ${relLabel(36)}`, 'Counted down from today. Rolling listings say so.'],
  ['Eligibility', 'First-year undergraduates', 'Read this before gathering documents.'],
  ['Official source', 'Not linked in demo data', 'Always the organization\u2019s own page, never a copy.'],
  ['Verification', 'Not yet verified', 'The date we last opened the source and checked the details.'],
];

const STATES = [
  ['Verified', 'We opened the official page and confirmed the details on the date shown.'],
  ['Not yet verified', 'Added, but not checked yet. Treat the details with care.'],
  ['Closed', 'The deadline has passed. Kept for reference and hidden by default.'],
  ['Flagged for review', 'Reported as suspicious or broken. Shown with a warning until reviewed.'],
];

export default function Home() {
  const state = useOpportunities();
  const counts = useMemo(() => {
    const c = {};
    state.data.forEach((o) => {
      const t = trustOf(o);
      if (t !== 'expired' && t !== 'flagged') c[o.type] = (c[o.type] || 0) + 1;
    });
    return c;
  }, [state.data]);

  return (
    <>
      <section className="wrap grid gap-10 pb-16 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-7">
          <h1 className="t-display">Opportunities, sorted by when they close.</h1>
          <p className="t-body-lg mt-6 max-w-[34rem]">
            Scholarships, internships, fresher jobs, free courses and competitions. Each one shows its official source and the date we last checked it.
          </p>
          <SearchBar />
          <p className="t-meta mt-5 flex flex-wrap gap-x-5 gap-y-1">
            <Link className="font-semibold text-forest underline underline-offset-4" to="/opportunities?closing=7">Closing within 7 days</Link>
            <Link className="font-semibold text-forest underline underline-offset-4" to="/opportunities?closing=30">Closing within 30 days</Link>
          </p>
        </div>
        <div className="lg:col-span-5 lg:pt-4">
          <DeadlineLedger state={state} />
        </div>
      </section>

      <section className="border-t border-line">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <h2 className="t-h1">Browse by type</h2>
              <p className="t-body-lg mt-4">Pick a category, then narrow by deadline, status and keyword.</p>
            </div>
          </div>
          <ul className="border-b border-line lg:col-span-8">
            {TYPES.map((t) => (
              <li key={t.id} className="border-t border-line">
                <Link to={`/opportunities?type=${t.id}`} className="group grid items-baseline gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <span>
                    <span className="t-h2 block group-hover:text-forest">{t.label}</span>
                    <span className="t-body mt-1 block max-w-prose text-ink-soft">{t.blurb}</span>
                  </span>
                  <span className="t-meta flex items-center gap-2 tabular-nums">
                    {!state.loading && !state.error && `${counts[t.id] || 0} open`}
                    <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-mist">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-5">
            <h2 className="t-h1">Every listing shows where it came from.</h2>
            <p className="t-body-lg mt-4">A listing is only called verified after someone has opened the official page and checked it. Everything else says so.</p>
            <dl className="mt-8 space-y-4">
              {STATES.map(([term, text]) => (
                <div key={term}>
                  <dt className="t-label">{term}</dt>
                  <dd className="t-body text-ink-soft">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-7">
            <div className="rounded-md border border-line bg-chalk p-5 sm:p-7">
              <p className="t-meta">Sample listing, demo data</p>
              <dl className="mt-3">
                {ANATOMY.map(([label, value, note]) => (
                  <div key={label} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[8rem_1fr_1fr]">
                    <dt className="t-label">{label}</dt>
                    <dd className="t-body font-medium">{value}</dd>
                    <dd className="t-meta">{note}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
