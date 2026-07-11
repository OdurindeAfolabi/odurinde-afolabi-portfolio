interface LogoProps {
  className?: string
  id?: string
}

/** Techie avatar badge: developer bust with afro, headphones and tinted glasses, gradient ring. */
export function Logo({ className = 'h-9 w-9', id = 'logo-g' }: LogoProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="0.5" stopColor="#818cf8" />
          <stop offset="1" stopColor="#c084fc" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <rect x="3" y="3" width="42" height="42" rx="12" />
        </clipPath>
      </defs>
      {/* Badge background + gradient ring */}
      <rect x="3" y="3" width="42" height="42" rx="12" fill="#0d1526" />
      <g clipPath={`url(#${id}-clip)`}>
        {/* Hoodie / shoulders */}
        <path d="M7 48 C7 37.5 15.5 33.5 24 33.5 C32.5 33.5 41 37.5 41 48 Z" fill="#1c2940" />
        <path d="M20 34.5 L24 39 L28 34.5" fill="none" stroke="#324566" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        {/* Neck */}
        <rect x="21" y="27.5" width="6" height="8" rx="2.4" fill="#7f5233" />
        {/* Afro halo (behind the face) */}
        <circle cx="24" cy="13.5" r="10.8" fill="#33261d" />
        <circle cx="14.8" cy="18.5" r="5.2" fill="#33261d" />
        <circle cx="33.2" cy="18.5" r="5.2" fill="#33261d" />
        {/* Head */}
        <ellipse cx="24" cy="21" rx="7.6" ry="8.4" fill="#9c6644" />
        {/* Afro fringe over the forehead */}
        <path d="M16.4 19 C16.4 13 19.6 12.4 24 12.4 C28.4 12.4 31.6 13 31.6 19 Q27.8 16.2 24 16.2 Q20.2 16.2 16.4 19 Z" fill="#33261d" />
        {/* Glasses — tinted, techie */}
        <rect x="16.8" y="18.5" width="6.4" height="5" rx="1.6" fill="rgba(125,211,252,0.28)" stroke="#7dd3fc" strokeWidth="1.3" />
        <rect x="24.8" y="18.5" width="6.4" height="5" rx="1.6" fill="rgba(125,211,252,0.28)" stroke="#7dd3fc" strokeWidth="1.3" />
        <path d="M23.2 20.9 h1.6" stroke="#7dd3fc" strokeWidth="1.3" strokeLinecap="round" />
        {/* Smile */}
        <path d="M21.6 27.2 Q24 28.8 26.4 27.2" fill="none" stroke="#5f3d28" strokeWidth="1.3" strokeLinecap="round" />
        {/* Headphones resting over the afro */}
        <path d="M13.5 17.5 C13.5 3 34.5 3 34.5 17.5" fill="none" stroke={`url(#${id})`} strokeWidth="2.4" strokeLinecap="round" />
        <rect x="11.6" y="17" width="4.6" height="8.4" rx="2.2" fill={`url(#${id})`} />
        <rect x="31.8" y="17" width="4.6" height="8.4" rx="2.2" fill={`url(#${id})`} />
      </g>
      <rect x="3" y="3" width="42" height="42" rx="12" fill="none" stroke={`url(#${id})`} strokeWidth="2" />
    </svg>
  )
}
