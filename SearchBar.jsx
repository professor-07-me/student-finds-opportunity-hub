import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { TYPES } from '../lib/types';

export default function SearchBar() {
  const navigate = useNavigate();
  const [type, setType] = useState('');
  const [q, setQ] = useState('');

  const submit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (type) p.set('type', type);
    if (q.trim()) p.set('q', q.trim());
    const s = p.toString();
    navigate(`/opportunities${s ? `?${s}` : ''}`);
  };

  return (
    <form onSubmit={submit} role="search" className="mt-8 max-w-xl">
      <fieldset className="flex flex-wrap gap-1">
        <legend className="sr-only">Opportunity type</legend>
        {[{ id: '', label: 'All' }, ...TYPES].map((t) => (
          <label key={t.id || 'all'}>
            <input type="radio" name="type" value={t.id} checked={type === t.id} onChange={() => setType(t.id)} className="peer sr-only" />
            <span className="inline-block cursor-pointer rounded-full px-3 py-1.5 text-sm font-semibold text-ink-soft hover:bg-mist peer-checked:bg-forest peer-checked:text-chalk peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-forest">
              {t.label}
            </span>
          </label>
        ))}
      </fieldset>
      <div className="mt-3 flex gap-2">
        <div className="relative flex-1">
          <label htmlFor="home-q" className="sr-only">Search by title or organization</label>
          <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft" aria-hidden="true" />
          <input id="home-q" className="field pl-10" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Title or organization" autoComplete="off" />
        </div>
        <button type="submit" className="btn btn-primary">Search</button>
      </div>
    </form>
  );
}
