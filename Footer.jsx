import { Link } from 'react-router-dom';
import Logo from './Logo';
import { TYPES } from '../lib/types';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="wrap grid gap-8 py-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Logo className="text-forest" />
          <p className="t-meta mt-3 max-w-sm">Always apply on the organization's own website. Check the official source before sharing documents or paying anything.</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm font-semibold">
          {TYPES.map((t) => (
            <li key={t.id}><Link className="hover:text-forest hover:underline" to={`/opportunities?type=${t.id}`}>{t.label}</Link></li>
          ))}
          <li><Link className="hover:text-forest hover:underline" to="/opportunities">All listings</Link></li>
        </ul>
      </div>
    </footer>
  );
}
