import { daysUntil } from './dates';

// Trust state shown on every listing.
export function trustOf(o) {
  if (o.status === 'flagged') return 'flagged';
  if (o.deadline && daysUntil(o.deadline) < 0) return 'expired';
  return o.verified_on ? 'verified' : 'unverified';
}

// Only http(s) links are ever rendered as hrefs.
export const safeUrl = (u) => (u && /^https?:\/\//i.test(u) ? u : null);

// Upcoming dated first, then rolling, then closed.
const rank = (o) => (!o.deadline ? 1 : daysUntil(o.deadline) < 0 ? 2 : 0);
export const byDeadline = (a, b) =>
  rank(a) - rank(b) || (a.deadline || '').localeCompare(b.deadline || '');
