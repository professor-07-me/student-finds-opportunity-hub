import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { TYPES } from '../lib/types';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const type = pathname === '/opportunities' ? new URLSearchParams(search).get('type') : null;

  useEffect(() => setOpen(false), [pathname, search]);
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-chalk">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link to="/" className="text-forest" aria-label="Student Opportunity Hub, home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {TYPES.map((t) => (
            <Link key={t.id} to={`/opportunities?type=${t.id}`} className="nav-link" aria-current={type === t.id ? 'page' : undefined}>
              {t.label}
            </Link>
          ))}
          <Link to="/opportunities" className="btn btn-ghost h-9 px-4" aria-current={pathname === '/opportunities' && !type ? 'page' : undefined}>
            All listings
          </Link>
        </nav>

        <button
          type="button"
          className="btn btn-ghost h-10 w-10 px-0 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-chalk lg:hidden">
          <ul className="wrap py-2">
            {[...TYPES.map((t) => ({ to: `/opportunities?type=${t.id}`, label: t.label })), { to: '/opportunities', label: 'All listings' }].map((l) => (
              <li key={l.to} className="border-b border-line last:border-0">
                <Link to={l.to} className="block py-4 font-display text-xl font-semibold">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
