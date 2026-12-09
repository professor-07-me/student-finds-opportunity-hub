import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useOpportunities } from '../hooks/useOpportunities';
import { typeOf } from '../lib/types';
import { daysUntil, fmtDate, relLabel } from '../lib/dates';
import { safeUrl, trustOf } from '../lib/opportunity';
import StatusChip, { DemoBadge } from '../components/StatusChip';
import { BackToList, Empty, ErrorState, Loading } from '../components/States';

const Banner = ({ tone, children }) => (
  <p role="note" className={`mt-6 rounded px-4 py-3 text-sm font-semibold ${tone}`}>{children}</p>
);

export default function OpportunityDetail() {
  const { id } = useParams();
  const { data, loading, error, reload } = useOpportunities();
  const o = data.find((x) => String(x.id) === id);

  const back = (
    <Link to="/opportunities" className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:underline">
      <ArrowLeft size={16} aria-hidden="true" /> All opportunities
    </Link>
  );

  if (loading || error || !o) {
    return (
      <div className="wrap py-10">
        {back}
        <div className="mt-6">
          {loading && <Loading rows={2} />}
          {error && <ErrorState onRetry={reload} />}
          {!loading && !error && !o && <Empty title="Listing not found" action={<BackToList />}>It may have been removed or the link may be wrong.</Empty>}
        </div>
      </div>
    );
  }

  const trust = trustOf(o);
  const source = safeUrl(o.source_url);
  const apply = safeUrl(o.apply_url);

  return (
    <div className="wrap py-10 lg:py-14">
      {back}
      <header className="mt-6 max-w-3xl">
        <p className="t-meta">{typeOf(o.type)?.singular}</p>
        <h1 className="t-h1 mt-1">{o.title}</h1>
        <p className="t-body-lg mt-2">{o.organization}</p>
        <div className="mt-4 flex flex-wrap gap-2"><StatusChip o={o} />{o.is_demo && <DemoBadge />}</div>
      </header>

      <div className="max-w-3xl">
        {o.is_demo && <Banner tone="bg-marigold text-forest">This is demonstration data. It is not a real opportunity and has no application link.</Banner>}
        {trust === 'flagged' && <Banner tone="bg-signal text-white">This listing was flagged as suspicious or broken. Do not share documents or payments until it is reviewed.</Banner>}
        {trust === 'expired' && <Banner tone="bg-mist text-ink">The deadline has passed. This listing is kept for reference.</Banner>}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="max-w-prose space-y-8 lg:col-span-7">
          <section>
            <h2 className="t-h2">About</h2>
            <p className="t-body mt-3">{o.description}</p>
          </section>
          <section>
            <h2 className="t-h2">Eligibility</h2>
            <p className="t-body mt-3">{o.eligibility || 'Not listed. Check the official source.'}</p>
          </section>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9" aria-label="Key details">
          <dl className="rounded-md border border-line bg-white p-5">
            <div>
              <dt className="t-label">Deadline</dt>
              <dd className="t-body mt-1">
                {o.deadline ? <>{fmtDate(o.deadline)}<span className="t-meta block">{relLabel(daysUntil(o.deadline))}</span></> : 'Rolling, no fixed deadline'}
              </dd>
            </div>
            <div className="mt-4 border-t border-line pt-4">
              <dt className="t-label">Verification</dt>
              <dd className="t-body mt-1">{o.verified_on ? `Details checked against the official source on ${fmtDate(o.verified_on)}.` : 'Not checked against the official source yet.'}</dd>
            </div>
            <div className="mt-4 border-t border-line pt-4">
              <dt className="t-label">Official source</dt>
              <dd className="t-body mt-1 break-words">
                {source ? <a className="font-semibold text-forest underline underline-offset-4" href={source} target="_blank" rel="noopener noreferrer">Open the official page</a> : 'No source on file.'}
              </dd>
            </div>
          </dl>
          {apply && trust !== 'flagged' && trust !== 'expired' && (
            <a className="btn btn-primary mt-4 w-full" href={apply} target="_blank" rel="noopener noreferrer">
              Apply on the official site <ExternalLink size={16} aria-hidden="true" />
            </a>
          )}
        </aside>
      </div>
    </div>
  );
}
