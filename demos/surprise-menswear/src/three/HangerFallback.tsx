/** Lightweight SVG stand-in for the 3D hanger (phones, reduced motion, no WebGL). */
export default function HangerFallback({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3E2BE" />
          <stop offset="0.45" stopColor="#C6A46A" />
          <stop offset="0.7" stopColor="#7A6136" />
          <stop offset="1" stopColor="#E3C995" />
        </linearGradient>
        <filter id="hglow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g fill="none" stroke="url(#hg)" strokeLinecap="round" strokeLinejoin="round" filter="url(#hglow)">
        <path d="M160 78 V58 C160 52 158 48 158 44 C158 30 168 22 178 22 C190 22 196 32 194 42 C192 50 184 54 178 52" strokeWidth="5" />
        <path d="M160 78 C130 95 70 130 22 166 C14 172 18 182 30 182 H290 C302 182 306 172 298 166 C250 130 190 95 160 78 Z" strokeWidth="5.5" />
      </g>
      <ellipse cx="160" cy="206" rx="110" ry="5" fill="#C6A46A" opacity="0.12" />
    </svg>
  );
}
