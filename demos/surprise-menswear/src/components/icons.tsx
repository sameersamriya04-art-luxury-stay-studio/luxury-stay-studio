export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.72.97 1-3.62-.24-.37a9.78 9.78 0 0 1-1.5-5.22c0-5.41 4.41-9.82 9.84-9.82a9.77 9.77 0 0 1 6.95 2.88 9.75 9.75 0 0 1 2.88 6.95c0 5.42-4.41 9.82-9.84 9.82zm8.37-18.2A11.75 11.75 0 0 0 12.04.13C5.5.13.2 5.43.2 11.95c0 2.09.55 4.12 1.58 5.92L.1 24l6.27-1.64a11.83 11.83 0 0 0 5.66 1.44h.01c6.52 0 11.83-5.3 11.83-11.82 0-3.16-1.23-6.13-3.46-8.37z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.86.24-1.45 1.48-1.45h1.57V4.47A21 21 0 0 0 14.3 4.3c-2.27 0-3.8 1.38-3.8 3.92v2.28H8v3h2.5V21h3z" />
    </svg>
  );
}

/** Rajasthani jaali-inspired lattice — used where owner photography is still to come. */
export function JaaliArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 500" className={className} role="img" aria-label="Gold jaali lattice artwork — placeholder for ethnic wear photography" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="jaali" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M25 2 L48 25 L25 48 L2 25 Z" fill="none" stroke="#C6A46A" strokeWidth="1" opacity="0.55" />
          <circle cx="25" cy="25" r="7" fill="none" stroke="#C6A46A" strokeWidth="1" opacity="0.8" />
          <path d="M25 18 Q32 25 25 32 Q18 25 25 18Z" fill="#C6A46A" opacity="0.35" />
          <circle cx="0" cy="0" r="3" fill="#C6A46A" opacity="0.45" />
          <circle cx="50" cy="0" r="3" fill="#C6A46A" opacity="0.45" />
          <circle cx="0" cy="50" r="3" fill="#C6A46A" opacity="0.45" />
          <circle cx="50" cy="50" r="3" fill="#C6A46A" opacity="0.45" />
        </pattern>
        <radialGradient id="jaaliGlow" cx="50%" cy="42%" r="65%">
          <stop offset="0" stopColor="#2a2318" />
          <stop offset="1" stopColor="#101010" />
        </radialGradient>
        <radialGradient id="jaaliFade" cx="50%" cy="45%" r="60%">
          <stop offset="0.35" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#101010" stopOpacity="0.95" />
        </radialGradient>
      </defs>
      <rect width="400" height="500" fill="url(#jaaliGlow)" />
      <rect width="400" height="500" fill="url(#jaali)" />
      {/* arch window */}
      <path d="M120 430 V210 Q120 120 200 92 Q280 120 280 210 V430 Z" fill="#101010" opacity="0.72" stroke="#C6A46A" strokeWidth="1.5" />
      <path d="M140 430 V214 Q140 140 200 116 Q260 140 260 214 V430" fill="none" stroke="#C6A46A" strokeWidth="0.75" opacity="0.6" />
      <rect width="400" height="500" fill="url(#jaaliFade)" />
    </svg>
  );
}
