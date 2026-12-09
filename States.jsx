import { Link } from 'react-router-dom';

export function Loading({ rows = 4 }) {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading listings</span>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="grid animate-pulse gap-4 border-t border-line py-5 sm:grid-cols-[6.5rem_1fr]">
          <div className="h-12 w-20 rounded-sm bg-mist" />
          <div className="space-y-2"><div className="h-5 w-3/4 rounded-sm bg-mist" /><div className="h-4 w-1/3 rounded-sm bg-mist" /></div>
        </div>
      ))}
    </div>
  );
}

export function Empty({ title, children, action }) {
  return (
    <div className="border-t border-line py-12">
      <h2 className="t-h3">{title}</h2>
      {children && <p className="t-body mt-2 max-w-prose text-ink-soft">{children}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ onRetry }) {
  return (
    <div role="alert" className="border-t border-line py-12">
      <h2 className="t-h3">Listings could not be loaded</h2>
      <p className="t-body mt-2 max-w-prose text-ink-soft">Check your connection and try again. If it keeps failing, the database may be unavailable.</p>
      <button type="button" className="btn btn-primary mt-5" onClick={onRetry}>Try again</button>
    </div>
  );
}

export const BackToList = () => <Link to="/opportunities" className="btn btn-ghost mt-5">Browse all listings</Link>;
