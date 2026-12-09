const DAY = 86400000;

// Parse 'YYYY-MM-DD' as a local date (avoids timezone day-shifts).
export const parseDate = (iso) => {
  const [y, m, d] = String(iso).slice(0, 10).split('-').map(Number);
  return new Date(y, m - 1, d);
};
const today = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };

export const daysUntil = (iso) => Math.round((parseDate(iso) - today()) / DAY);

export const fmtDate = (iso) =>
  parseDate(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const isoIn = (n) => {
  const d = today();
  d.setDate(d.getDate() + n);
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

export const relLabel = (d) =>
  d < 0 ? 'Closed' : d === 0 ? 'Closes today' : d === 1 ? 'Closes tomorrow' : `${d} days left`;
