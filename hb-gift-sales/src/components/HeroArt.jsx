export default function HeroArt() {
  return (
    <svg aria-labelledby="gift-art-title" className="hero-art" role="img" viewBox="0 0 620 540">
      <title id="gift-art-title">Corporate gift set with branded notebook, mug, pen and ribboned gift boxes</title>
      <defs>
        <linearGradient id="boxFront" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#176fc0" />
          <stop offset="1" stopColor="#073b76" />
        </linearGradient>
        <linearGradient id="boxSide" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#0d4e91" />
          <stop offset="1" stopColor="#052b5b" />
        </linearGradient>
        <linearGradient id="goldRibbon" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#e7f3fc" />
          <stop offset=".55" stopColor="#9fc6e6" />
          <stop offset="1" stopColor="#5d92c1" />
        </linearGradient>
        <linearGradient id="mug" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="1" stopColor="#e9dfc9" />
        </linearGradient>
        <pattern height="28" id="najdi" patternTransform="rotate(45)" patternUnits="userSpaceOnUse" width="28">
          <path d="M0 14L14 0l14 14-14 14z" fill="none" stroke="#b8d7ee" strokeOpacity=".2" strokeWidth="1.2" />
          <circle cx="14" cy="14" fill="#b8d7ee" fillOpacity=".22" r="2" />
        </pattern>
        <filter height="150%" id="soft-shadow" width="150%" x="-25%" y="-20%">
          <feDropShadow dx="0" dy="15" floodColor="#062b1d" floodOpacity=".33" stdDeviation="13" />
        </filter>
      </defs>
      <ellipse cx="320" cy="476" fill="#062d5d" opacity=".3" rx="230" ry="25" />
      <g filter="url(#soft-shadow)">
        <path d="M101 283l204-94 207 94-207 105z" fill="#8fb9dc" />
        <path d="M101 283l204 105v122L101 400z" fill="url(#boxFront)" />
        <path d="M305 388l207-105v117L305 510z" fill="url(#boxSide)" />
        <path d="M101 283l204-94 207 94-207 105z" fill="#1264ae" />
        <path d="M101 283l204-94 207 94-207 105z" fill="url(#najdi)" />
        <path d="M286 198l39-18 205 103-40 20z" fill="url(#goldRibbon)" />
        <path d="M287 382l37 19v113l-37-19z" fill="url(#goldRibbon)" />
        <path d="M324 401l40-20v115l-40 20z" fill="#b68e3e" />
        <path d="M310 186c-35-42-78-7-25 23l25 15 25-15c53-30 10-65-25-23z" fill="none" stroke="url(#goldRibbon)" strokeWidth="11" />
        <path d="M309 202v43" stroke="#d8b860" strokeWidth="9" />
      </g>
      <g transform="translate(60 242)">
        <path d="M18 15h148v183H18z" fill="#0a3b2b" />
        <path d="M9 8h148v183H9z" fill="#123d2e" />
        <path d="M20 18h126v163H20z" fill="none" stroke="#9fc6e6" strokeOpacity=".45" />
        <path d="M32 39h102" stroke="#9fc6e6" strokeOpacity=".5" />
        <text fill="#f3ead7" fontFamily="Arial, sans-serif" fontSize="19" fontWeight="700" letterSpacing="4" textAnchor="middle" x="83" y="106">LOGO</text>
        <path d="M36 121h94" stroke="#f3ead7" strokeOpacity=".35" />
        <path d="M44 145h78" stroke="#f3ead7" strokeOpacity=".22" />
      </g>
      <g transform="translate(373 218)">
        <path d="M20 24h103v170a24 24 0 0 1-24 24H44a24 24 0 0 1-24-24z" fill="url(#mug)" />
        <path d="M123 62h22a34 34 0 0 1 0 68h-22" fill="none" stroke="#e9dfc9" strokeWidth="16" />
        <path d="M123 71h18a25 25 0 0 1 0 50h-18" fill="none" stroke="#fffaf0" strokeWidth="7" />
        <path d="M40 95h61" stroke="#0b56a4" strokeOpacity=".55" strokeWidth="1.5" />
        <text fill="#0b56a4" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700" letterSpacing="2.4" textAnchor="middle" x="72" y="117">LOGO</text>
        <ellipse cx="71" cy="25" fill="#fffdf7" rx="52" ry="12" />
      </g>
      <g transform="translate(440 364) rotate(-23)">
        <rect fill="#0b56a4" height="12" rx="6" width="132" x="0" y="0" />
        <path d="M124 0l25 6-25 6z" fill="#9fc6e6" />
        <rect fill="#6e9fc9" height="12" rx="3" width="22" x="11" y="0" />
        <path d="M25 0v12" stroke="#e7f3fc" strokeWidth="2" />
        <path d="M-8 6l9-6v12z" fill="#d4d7c8" />
      </g>
      <g fill="#b8d7ee">
        <path d="M122 91l4 13 13 4-13 4-4 13-4-13-13-4 13-4z" />
        <path d="M473 105l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
        <path d="M535 233l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" />
        <circle cx="190" cy="130" r="3" />
        <circle cx="519" cy="167" r="3" />
        <circle cx="88" cy="194" r="2.5" />
      </g>
      <path d="M83 438l15-3M100 453l11 9M520 403l-14 5M538 388l9-11" fill="none" stroke="#b8d7ee" strokeLinecap="round" strokeOpacity=".55" strokeWidth="2" />
    </svg>
  )
}
