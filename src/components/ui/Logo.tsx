interface LogoProps {
  className?: string
  id?: string
}

/** Gradient app-icon tile with a phone outline and code brackets. */
export function Logo({ className = 'h-9 w-9', id = 'logo-g' }: LogoProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="0.5" stopColor="#818cf8" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${id})`} />
      <rect x="15" y="9" width="18" height="30" rx="4.5" fill="rgba(6,10,19,0.3)" stroke="#fff" strokeWidth="2.2" />
      <path d="M20.8 20.6 17.6 24l3.2 3.4" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M27.2 20.6 30.4 24l-3.2 3.4" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25.3 19.2l-2.6 9.6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M21.5 34.5h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <path d="M22 13h4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
    </svg>
  )
}
