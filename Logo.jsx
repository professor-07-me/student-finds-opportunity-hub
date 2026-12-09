export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <path d="M2 2h18l6 6v18H2z" fill="currentColor" />
        <path d="M20 2v6h6z" fill="#F0B429" />
      </svg>
      <span className="font-display text-[1.05rem] font-semibold leading-none tracking-tight">Student Opportunity Hub</span>
    </span>
  );
}
