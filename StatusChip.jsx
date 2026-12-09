import { BadgeCheck, CircleHelp, Clock, TriangleAlert } from 'lucide-react';
import { fmtDate } from '../lib/dates';
import { trustOf } from '../lib/opportunity';

export default function StatusChip({ o }) {
  const t = trustOf(o);
  const map = {
    verified: { cls: 'bg-forest-100 text-forest', Icon: BadgeCheck, text: `Verified ${o.verified_on ? fmtDate(o.verified_on) : ''}` },
    unverified: { cls: 'bg-mist text-ink-soft', Icon: CircleHelp, text: 'Not yet verified' },
    expired: { cls: 'border border-line text-ink-soft', Icon: Clock, text: 'Closed' },
    flagged: { cls: 'bg-signal text-white', Icon: TriangleAlert, text: 'Flagged for review' },
  }[t];
  return (
    <span className={`chip ${map.cls}`}>
      <map.Icon size={14} aria-hidden="true" />
      {map.text}
    </span>
  );
}

export function DemoBadge() {
  return <span className="chip bg-marigold text-forest">Demo data</span>;
}
