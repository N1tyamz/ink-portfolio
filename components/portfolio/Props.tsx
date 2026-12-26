import { sealBlobPath } from '@/lib/writing';

/* ------------------------------------------------------------------ */
/*  Luxury fountain pen — viewBox 60 x 320, nib tip at (30, 316)       */
/* ------------------------------------------------------------------ */

export function FountainPen() {
  return (
    <svg viewBox="0 0 60 320" focusable="false">
      <defs>
        <linearGradient id="fp-barrel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#050811" />
          <stop offset="0.12" stopColor="#0a1026" />
          <stop offset="0.3" stopColor="#1d2d5c" />
          <stop offset="0.44" stopColor="#3e548a" />
          <stop offset="0.52" stopColor="#4c66a6" />
          <stop offset="0.62" stopColor="#263a6d" />
          <stop offset="0.8" stopColor="#0d1638" />
          <stop offset="1" stopColor="#04070f" />
        </linearGradient>
        <linearGradient id="fp-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5a3d12" />
          <stop offset="0.2" stopColor="#b98a34" />
          <stop offset="0.42" stopColor="#f8e2a2" />
          <stop offset="0.56" stopColor="#d6a84e" />
          <stop offset="0.78" stopColor="#8a6423" />
          <stop offset="1" stopColor="#4d3410" />
        </linearGradient>
        <linearGradient id="fp-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#666d78" />
          <stop offset="0.18" stopColor="#c3cad3" />
          <stop offset="0.38" stopColor="#ffffff" />
          <stop offset="0.56" stopColor="#b6bec9" />
          <stop offset="0.8" stopColor="#77808b" />
          <stop offset="1" stopColor="#4f5660" />
        </linearGradient>
        <linearGradient id="fp-grip" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#04060d" />
          <stop offset="0.32" stopColor="#161f36" />
          <stop offset="0.58" stopColor="#334263" />
          <stop offset="0.78" stopColor="#141c31" />
          <stop offset="1" stopColor="#03050a" />
        </linearGradient>
      </defs>

      <g transform="rotate(34 30 316)">
        {/* cap */}
        <path d="M14 28 C14 11 20 3 30 3 C40 3 46 11 46 28 L46 85 L14 85 Z" fill="url(#fp-barrel)" />
        <path d="M21.5 17 C22.5 10 25.5 6.5 28.5 5.8 C25.8 10 24 16.5 23.6 27 L23.6 80 L21.4 80 Z" fill="#ffffff" opacity="0.16" />

        {/* clip */}
        <path
          d="M43 11 C47.5 13 48.6 19 47.6 27 L45.6 71 C45.4 77 42.4 80.6 39.4 79.6 C36.8 78.7 36.2 75.6 36.8 71.5 L38.8 30 C39.1 21.5 40 13.5 43 11 Z"
          fill="url(#fp-gold)"
        />
        <path d="M42.4 14.5 C41.4 22 40.3 31 39.8 41 L38.5 70" stroke="#fff6d2" strokeOpacity="0.6" strokeWidth="0.9" strokeLinecap="round" fill="none" />
        <circle cx="40.5" cy="80.6" r="2.8" fill="url(#fp-gold)" />
        <circle cx="39.6" cy="79.5" r="0.8" fill="#fff2c0" opacity="0.75" />

        {/* gold cap band */}
        <rect x="13.2" y="84" width="33.6" height="8" rx="2.2" fill="url(#fp-gold)" />
        <rect x="13.2" y="89.6" width="33.6" height="1.4" fill="#3d2a0b" opacity="0.5" />
        <rect x="15.2" y="85.2" width="3" height="5.6" rx="1.2" fill="#ffffff" opacity="0.35" />

        {/* lacquer barrel */}
        <rect x="15" y="92" width="30" height="164" rx="2.5" fill="url(#fp-barrel)" />
        <rect x="21.2" y="96" width="3.2" height="156" rx="1.6" fill="#ffffff" opacity="0.17" />
        <rect x="41.4" y="95" width="1.6" height="158" rx="0.8" fill="#ffffff" opacity="0.08" />
        <rect x="15" y="92" width="30" height="6" fill="#000000" opacity="0.22" />

        {/* barrel trim */}
        <rect x="14.6" y="252" width="31" height="5.6" rx="1.6" fill="url(#fp-gold)" />
        <rect x="14.6" y="253.4" width="31" height="1.1" fill="#fff3c8" opacity="0.4" />

        {/* grip section */}
        <path d="M18.5 257.6 L41.5 257.6 L37 288 L23 288 Z" fill="url(#fp-grip)" />
        <path d="M22.7 260 L24.9 284" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.2" strokeLinecap="round" />

        {/* polished steel nib */}
        <path d="M24.6 284.5 L35.4 284.5 C35.9 294 33.9 306.5 30 316 C26.1 306.5 24.1 294 24.6 284.5 Z" fill="url(#fp-steel)" />
        <path d="M30 284.5 L30 316 L26.5 306.5 C24.8 297.5 24.4 290 24.6 284.5 Z" fill="#ffffff" opacity="0.24" />
        <path d="M24.6 284.5 L35.4 284.5" stroke="#4f5660" strokeWidth="1" />
        <path d="M27.6 287 C27.2 294 27.8 300 29 305" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="0.7" fill="none" strokeLinecap="round" />
        <line x1="30" y1="287.8" x2="30" y2="314.6" stroke="#14161c" strokeWidth="0.85" />
        <circle cx="30" cy="291.8" r="1.2" fill="#14161c" />
        <circle cx="29.6" cy="291.4" r="0.4" fill="#9aa3ae" opacity="0.7" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Faceted glass ink bottle, mouth centre at SVG point (60, 33)       */
/* ------------------------------------------------------------------ */

function InkBottleSvg() {
  return (
    <svg className="ink-bottle__svg" data-bottle-svg viewBox="0 0 120 150" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ib-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.78" />
          <stop offset="0.42" stopColor="#dfe7ea" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.52" />
        </linearGradient>
        <linearGradient id="ib-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000000" stopOpacity="0" />
          <stop offset="0.55" stopColor="#000000" stopOpacity="0.16" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id="ib-gloss" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="ib-inner">
          <path d="M28 44 C23 50 19 58 18 67 L18 123 C18 131 24 135 31 136 L89 136 C96 135 102 131 102 123 L102 67 C101 58 97 50 92 44 Z" />
        </clipPath>
      </defs>

      {/* glass body */}
      <path
        d="M26 40 C20 46 14 56 13 66 L13 124 C13 135 21 141 31 141 L89 141 C99 141 107 135 107 124 L107 66 C106 56 100 46 94 40 Z"
        fill="url(#ib-glass)"
        stroke="#8e9ca2"
        strokeOpacity="0.6"
        strokeWidth="1.6"
      />

      {/* liquid ink, clipped to the inside of the glass */}
      <g clipPath="url(#ib-inner)">
        <rect className="ink-fill" x="8" y="62" width="104" height="82" fill="var(--ink)" />
        <ellipse className="ink-fill" cx="60" cy="63" rx="46" ry="11" fill="var(--ink)" />
        <ellipse cx="60" cy="62" rx="40" ry="8.4" fill="#ffffff" opacity="0.12" />
        <rect x="8" y="60" width="104" height="84" fill="url(#ib-shade)" />
        <rect x="18" y="60" width="24" height="84" fill="url(#ib-gloss)" opacity="0.35" />
      </g>

      {/* facets + reflections */}
      <path d="M37 43 L29 136" stroke="#ffffff" strokeOpacity="0.24" strokeWidth="1.2" fill="none" />
      <path d="M85 43 L93 136" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.2" fill="none" />
      <path d="M85 43 L93 136" stroke="#2b3136" strokeOpacity="0.12" strokeWidth="3.4" fill="none" transform="translate(1.6 0)" />
      <path d="M19.5 72 C17.6 88 17.6 106 20.6 122" stroke="#ffffff" strokeOpacity="0.58" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <path d="M103.2 78 C105 92 105 108 103 120" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      <path d="M27 44 C34 41 44 40 52 40" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" fill="none" />

      {/* wide open mouth */}
      <ellipse cx="60" cy="34.5" rx="35" ry="13.6" fill="#e9eef0" fillOpacity="0.42" stroke="#8e9ca2" strokeOpacity="0.7" strokeWidth="1.6" />
      <ellipse cx="60" cy="34" rx="28.5" ry="10.2" fill="#0d0d10" fillOpacity="0.22" />
      <ellipse className="ink-fill" cx="60" cy="35.4" rx="27" ry="9.2" fill="var(--ink)" />
      <ellipse cx="60" cy="34.4" rx="27" ry="9.2" fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2" />
      <path d="M30 28.4 A35 13.6 0 0 1 80 24.6" fill="none" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.8" strokeLinecap="round" />

      {/* ripple rings inside the ink surface */}
      <ellipse className="ink-ripple" cx="60" cy="35.6" rx="12" ry="4.2" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.4" />
      <ellipse className="ink-ripple ink-ripple--late" cx="60" cy="35.6" rx="8" ry="2.8" fill="none" stroke="#ffffff" strokeOpacity="0.8" strokeWidth="1.2" />

      {/* falling droplet */}
      <g className="ink-droplet">
        <path className="ink-fill" d="M60 38 C63.4 44.2 63.8 49 60 52.2 C56.2 49 56.6 44.2 60 38 Z" fill="var(--ink)" />
        <ellipse cx="58.6" cy="46.4" rx="0.9" ry="2.1" fill="#ffffff" opacity="0.5" />
      </g>
    </svg>
  );
}

export function InkBottle() {
  return (
    <button
      type="button"
      className="ink-bottle"
      data-ink-bottle
      aria-label="Dip the pen into the ink bottle to change ink colour"
      title="Dip for the next ink colour"
    >
      <span className="ink-bottle__label" aria-hidden="true">
        dip me
      </span>
      <InkBottleSvg />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Pressed red wax seal                                               */
/* ------------------------------------------------------------------ */

const sealOuter = sealBlobPath(60, 60, 49);
const sealLip = sealBlobPath(60, 58.4, 48.2);

export function WaxSeal() {
  return (
    <div className="wax-seal" data-seal aria-hidden="true">
      <svg viewBox="0 0 120 120" focusable="false">
        <defs>
          <radialGradient id="ws-red" cx="0.36" cy="0.3" r="0.82">
            <stop offset="0" stopColor="#ad2a2a" />
            <stop offset="0.34" stopColor="#8f1d1d" />
            <stop offset="0.72" stopColor="#741616" />
            <stop offset="1" stopColor="#5c0e0e" />
          </radialGradient>
          <radialGradient id="ws-inner" cx="0.44" cy="0.38" r="0.72">
            <stop offset="0" stopColor="#9b2121" />
            <stop offset="0.68" stopColor="#7d1818" />
            <stop offset="1" stopColor="#671111" />
          </radialGradient>
        </defs>

        <path d={sealOuter} fill="url(#ws-red)" stroke="#540c0c" strokeWidth="1.2" />
        <path d={sealLip} fill="none" stroke="#d99191" strokeOpacity="0.32" strokeWidth="1.6" />

        <circle cx="60" cy="60" r="38.5" fill="url(#ws-inner)" stroke="#571010" strokeWidth="2" strokeOpacity="0.62" />
        <path d="M31.5 44.5 A37 37 0 0 1 82 30.5" fill="none" stroke="#e2a4a4" strokeOpacity="0.34" strokeWidth="2" strokeLinecap="round" />
        <path d="M25 65 A37 37 0 0 0 52 95.5" fill="none" stroke="#450909" strokeOpacity="0.5" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="60" cy="60" r="29" fill="none" stroke="#551010" strokeOpacity="0.55" strokeWidth="1.4" />

        <text
          x="59.2"
          y="71.4"
          textAnchor="middle"
          fontSize="33"
          fontStyle="italic"
          fill="#e9b0b0"
          fillOpacity="0.4"
          letterSpacing="-1.5"
          style={{ fontFamily: 'var(--font-instrument), Georgia, serif' }}
        >
          NJ
        </text>
        <text
          x="60"
          y="72.2"
          textAnchor="middle"
          fontSize="33"
          fontStyle="italic"
          fill="#470a0a"
          fillOpacity="0.9"
          letterSpacing="-1.5"
          style={{ fontFamily: 'var(--font-instrument), Georgia, serif' }}
        >
          NJ
        </text>
      </svg>
    </div>
  );
}
