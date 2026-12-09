import { daysUntil, parseDate, relLabel } from '../lib/dates';

export default function DateBlock({ deadline }) {
  if (!deadline) {
    return (
      <div>
        <p className="font-display text-xl font-semibold leading-none">Rolling</p>
        <p className="t-meta mt-1">No fixed deadline</p>
      </div>
    );
  }
  const d = daysUntil(deadline);
  const dt = parseDate(deadline);
  const closed = d < 0;
  return (
    <div className={closed ? 'text-ink-soft' : ''}>
      <p className="font-display text-3xl font-semibold leading-none tabular-nums">{dt.getDate()}</p>
      <p className="text-sm font-semibold">{dt.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</p>
      <p className={`mt-1 text-xs ${!closed && d <= 7 ? 'font-semibold text-signal' : 'text-ink-soft'}`}>{relLabel(d)}</p>
    </div>
  );
}
