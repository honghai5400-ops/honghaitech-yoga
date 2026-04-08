export function PrimaryButton({ href, children, className = '' }) {
  return (
    <a
      href={href}
      className={`inline-flex rounded-full bg-ink px-6 py-3.5 text-center text-sm font-semibold text-white shadow-soft transition hover:translate-y-[-1px] hover:bg-moss ${className}`}
    >
      {children}
    </a>
  );
}

export function SecondaryButton({ href, children, className = '' }) {
  return (
    <a
      href={href}
      className={`inline-flex rounded-full border border-ink/15 bg-white/80 px-6 py-3.5 text-center text-sm font-semibold text-ink transition hover:border-moss hover:bg-white/95 ${className}`}
    >
      {children}
    </a>
  );
}

export function YellowButton({ href, children, className = '' }) {
  return (
    <a
      href={href}
      className={`inline-flex rounded-full bg-[#f4d160] px-8 py-4 text-center text-sm font-bold uppercase tracking-wider text-ink shadow-md transition hover:translate-y-[-2px] hover:bg-[#e6c14d] hover:shadow-lg active:translate-y-0 ${className}`}
    >
      {children}
    </a>
  );
}
