/**
 * Illustrations originales (SVG) des panneaux du téléviseur de l'accueil.
 * Aucun logo, aucune marque, aucune personne réelle.
 */
export function SportsArt() {
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e40af" />
          <stop offset="0.7" stopColor="#0b1536" />
          <stop offset="1" stopColor="#06101f" />
        </linearGradient>
        <radialGradient id="sp-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sp-ball" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#b9c4e6" />
        </radialGradient>
      </defs>
      <rect width="200" height="300" fill="url(#sp-sky)" />
      <polygon points="0,0 60,0 120,210 -20,210" fill="#fff" opacity="0.07" />
      <polygon points="200,0 140,0 80,210 220,210" fill="#fff" opacity="0.07" />
      <circle cx="30" cy="12" r="22" fill="url(#sp-glow)" />
      <circle cx="170" cy="12" r="22" fill="url(#sp-glow)" />
      <path d="M0 160 Q100 130 200 160 L200 215 L0 215 Z" fill="#050b1c" />
      {Array.from({ length: 28 }).map((_, i) => (
        <circle key={i} cx={8 + (i % 14) * 14} cy={172 + Math.floor(i / 14) * 14 + (i % 3)} r="1.6" fill="#fde68a" opacity="0.6" />
      ))}
      <polygon points="0,215 200,215 270,300 -70,300" fill="#15803d" opacity="0.7" />
      <ellipse cx="100" cy="258" rx="46" ry="14" fill="none" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5" />
      <line x1="30" y1="258" x2="170" y2="258" stroke="#fff" strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="100" cy="125" r="62" fill="url(#sp-glow)" opacity="0.5" />
      <circle cx="100" cy="125" r="38" fill="url(#sp-ball)" />
      <polygon points="100,106 117,118 111,138 89,138 83,118" fill="#16203d" />
      <g stroke="#16203d" strokeWidth="2.2" strokeLinecap="round">
        <line x1="100" y1="106" x2="100" y2="91" />
        <line x1="117" y1="118" x2="131" y2="112" />
        <line x1="111" y1="138" x2="121" y2="150" />
        <line x1="89" y1="138" x2="79" y2="150" />
        <line x1="83" y1="118" x2="69" y2="112" />
      </g>
    </svg>
  )
}

export function MoviesArt() {
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="mv-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#be123c" />
          <stop offset="0.65" stopColor="#3a0a1c" />
          <stop offset="1" stopColor="#12040b" />
        </linearGradient>
        <linearGradient id="mv-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern id="mv-holes" width="22" height="16" patternUnits="userSpaceOnUse">
          <rect x="6" y="4" width="10" height="8" rx="2" fill="#fff" opacity="0.55" />
        </pattern>
      </defs>
      <rect width="200" height="300" fill="url(#mv-bg)" />
      <polygon points="100,-10 30,250 170,250" fill="url(#mv-beam)" opacity="0.5" />
      <rect x="0" y="0" width="22" height="300" fill="#0a0a0f" opacity="0.85" />
      <rect x="0" y="0" width="22" height="300" fill="url(#mv-holes)" />
      <rect x="178" y="0" width="22" height="300" fill="#0a0a0f" opacity="0.85" />
      <rect x="178" y="0" width="22" height="300" fill="url(#mv-holes)" />
      <circle cx="100" cy="125" r="56" fill="#1a050d" stroke="#fff" strokeOpacity="0.7" strokeWidth="4" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={100 + 32 * Math.cos((a * Math.PI) / 180)} cy={125 + 32 * Math.sin((a * Math.PI) / 180)} r="11" fill="#be123c" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
      ))}
      <circle cx="100" cy="125" r="9" fill="#fff" opacity="0.85" />
      <rect x="40" y="215" width="120" height="6" rx="3" fill="#fff" opacity="0.18" />
    </svg>
  )
}

export function SeriesArt() {
  return (
    <svg viewBox="0 0 200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="sr-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7e22ce" />
          <stop offset="0.7" stopColor="#1b0a3d" />
          <stop offset="1" stopColor="#0c041a" />
        </linearGradient>
        <linearGradient id="sr-play" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c084fc" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <rect width="200" height="300" fill="url(#sr-bg)" />
      <rect x="36" y="58" width="128" height="86" rx="12" fill="#fff" opacity="0.08" />
      <rect x="28" y="72" width="144" height="96" rx="12" fill="#fff" opacity="0.12" />
      <rect x="20" y="88" width="160" height="108" rx="14" fill="#1b0a3d" stroke="#c084fc" strokeOpacity="0.7" strokeWidth="2" />
      <circle cx="100" cy="142" r="34" fill="url(#sr-play)" />
      <polygon points="92,125 92,159 120,142" fill="#fff" />
      {[[40, 40], [160, 52], [28, 230], [172, 236], [100, 24]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 7} L${x + 2} ${y - 2} L${x + 7} ${y} L${x + 2} ${y + 2} L${x} ${y + 7} L${x - 2} ${y + 2} L${x - 7} ${y} L${x - 2} ${y - 2}Z`} fill="#fff" opacity="0.7" />
      ))}
      <rect x="20" y="214" width="160" height="5" rx="2.5" fill="#fff" opacity="0.15" />
      <rect x="20" y="214" width="92" height="5" rx="2.5" fill="url(#sr-play)" />
    </svg>
  )
}
