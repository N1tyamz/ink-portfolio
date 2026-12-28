import type { ReactNode } from 'react';
import type { WorkId } from '@/lib/data';

const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

function BrowserFrame({
  bg,
  bar,
  chrome,
  url,
  children,
}: {
  bg: string;
  bar: string;
  chrome: string;
  url: string;
  children: ReactNode;
}) {
  return (
    <>
      <rect width="960" height="600" fill={bg} />
      <rect width="960" height="58" fill={bar} />
      <circle cx="36" cy="29" r="6" fill={chrome} opacity="0.9" />
      <circle cx="58" cy="29" r="6" fill={chrome} opacity="0.62" />
      <circle cx="80" cy="29" r="6" fill={chrome} opacity="0.42" />
      <rect x="118" y="15" width="480" height="28" rx="14" fill={chrome} opacity="0.14" />
      <text x="138" y="34" fontFamily={MONO} fontSize="15" fill={chrome} opacity="0.8">
        {url}
      </text>
      {children}
    </>
  );
}

function QadamVisual() {
  return (
    <BrowserFrame bg="#e9ebf4" bar="#1b2560" chrome="#f3efe4" url="qadam.hub / opportunities">
      <rect x="404" y="106" width="492" height="442" rx="26" fill="#f8f6ef" stroke="#d4d9e9" strokeWidth="2" />
      <rect x="436" y="138" width="170" height="14" rx="7" fill="#1b2560" opacity="0.85" />
      <rect x="436" y="164" width="96" height="9" rx="4.5" fill="#a9b3d4" />
      {[0, 1, 2].map((i) => {
        const y = 204 + i * 98;
        return (
          <g key={i}>
            <rect x="436" y={y} width="428" height="78" rx="18" fill="#ffffff" stroke="#dce0ee" strokeWidth="2" />
            <circle cx="474" cy={y + 39} r="15" fill="#e6eaf6" />
            <rect x="504" y={y + 22} width={160 - i * 20} height="11" rx="5.5" fill="#1b2560" opacity="0.82" />
            <rect x="504" y={y + 45} width="214" height="9" rx="4.5" fill="#b6bfdc" />
            <rect x="792" y={y + 27} width="52" height="24" rx="12" fill="#1b2560" />
            {i === 1 ? <rect x="668" y={y + 27} width="110" height="24" rx="12" fill="#e6eaf6" /> : null}
          </g>
        );
      })}

      <path d="M204 148 L306 184 V292 C306 366 262 420 204 448 C146 420 102 366 102 292 V184 Z" fill="#1b2560" />
      <path
        d="M204 170 L286 199 V290 C286 352 250 398 204 424 C158 398 122 352 122 290 V199 Z"
        fill="none"
        stroke="#3e548a"
        strokeWidth="3"
      />
      <rect x="178" y="286" width="52" height="42" rx="9" fill="#f3efe4" />
      <path d="M188 286 V270 A16 16 0 0 1 220 270 V286" fill="none" stroke="#f3efe4" strokeWidth="8" strokeLinecap="round" />
      <circle cx="204" cy="303" r="6" fill="#1b2560" />
      <rect x="201" y="305" width="6" height="14" rx="3" fill="#1b2560" />

      <g>
        <rect x="300" y="114" width="170" height="64" rx="22" fill="#3e548a" />
        <path d="M330 176 L318 196 L346 178 Z" fill="#3e548a" />
        <rect x="322" y="134" width="104" height="9" rx="4.5" fill="#f3efe4" opacity="0.92" />
        <rect x="322" y="152" width="66" height="9" rx="4.5" fill="#f3efe4" opacity="0.55" />
      </g>

      <g>
        <rect x="72" y="470" width="196" height="66" rx="22" fill="#f8f6ef" stroke="#1b2560" strokeWidth="3" />
        <path d="M234 534 L250 552 L220 536 Z" fill="#f8f6ef" stroke="#1b2560" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="110" cy="503" r="7" fill="#1b2560" />
        <circle cx="136" cy="503" r="7" fill="#1b2560" opacity="0.65" />
        <circle cx="162" cy="503" r="7" fill="#1b2560" opacity="0.42" />
        <circle cx="188" cy="503" r="7" fill="#1b2560" opacity="0.24" />
      </g>

      <path d="M560 214 C528 258 466 262 418 232" fill="none" stroke="#3e548a" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
      <circle cx="84" cy="122" r="5" fill="#3e548a" />
      <circle cx="126" cy="98" r="3" fill="#3e548a" opacity="0.6" />
      <circle cx="112" cy="444" r="4" fill="#3e548a" opacity="0.5" />
    </BrowserFrame>
  );
}

function RansomwareVisual() {
  const tiles = [
    { x: 616, y: 128, alert: false },
    { x: 732, y: 128, alert: true },
    { x: 848, y: 128, alert: false },
    { x: 616, y: 244, alert: false },
    { x: 732, y: 244, alert: false },
    { x: 848, y: 244, alert: true },
  ];
  return (
    <BrowserFrame bg="#22252d" bar="#15171c" chrome="#e8e4d8" url="soc-lab / incident-042">
      <rect x="60" y="104" width="516" height="452" rx="18" fill="#191c22" stroke="#3b414d" strokeWidth="2" />
      <path d="M60 122 a18 18 0 0 1 18 -18 h480 a18 18 0 0 1 18 18 v34 h-516 z" fill="#232731" />
      <circle cx="88" cy="130" r="6" fill="#e8e4d8" opacity="0.75" />
      <circle cx="110" cy="130" r="6" fill="#e8e4d8" opacity="0.45" />
      <circle cx="132" cy="130" r="6" fill="#e8e4d8" opacity="0.3" />

      <g fontFamily={MONO} fontSize="18">
        <text x="92" y="204" fill="#e8e4d8">
          {'PS C:\\SOC> .\\simulate_mass_changes.ps1'}
        </text>
        <text x="92" y="242" fill="#8f96a4">
          {'[+] canary files planted: 240'}
        </text>
        <text x="92" y="280" fill="#8f96a4">
          {'[+] watcher: Sysmon event 11 / 23'}
        </text>
        <text x="92" y="318" fill="#ff7a5c">
          {'[!] mass rename burst detected'}
        </text>
        <text x="92" y="356" fill="#8f96a4">
          {'[->] Wazuh rule 100214 fired'}
        </text>
        <text x="92" y="394" fill="#e8e4d8">
          {'    MITRE ATT&CK: T1486'}
        </text>
      </g>
      <rect x="92" y="426" width="12" height="20" fill="#e8e4d8" />
      <rect x="92" y="482" width="300" height="8" rx="4" fill="#3b414d" />
      <rect x="92" y="502" width="200" height="8" rx="4" fill="#2f343f" />

      {tiles.map((t, i) => (
        <g key={i}>
          <rect
            x={t.x}
            y={t.y}
            width="96"
            height="96"
            rx="18"
            fill={t.alert ? '#3a2422' : '#2a2e38'}
            stroke={t.alert ? '#ff7a5c' : '#3b414d'}
            strokeWidth="2"
          />
          {t.alert ? (
            <g stroke="#ff7a5c" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d={`M${t.x + 48} ${t.y + 26} V${t.y + 50}`} />
              <circle cx={t.x + 48} cy={t.y + 66} r="2.5" fill="#ff7a5c" stroke="none" />
            </g>
          ) : (
            <g fill="#e8e4d8">
              <rect x={t.x + 24} y={t.y + 34} width="48" height="9" rx="4.5" opacity={i % 2 === 0 ? 0.85 : 0.4} />
              <rect x={t.x + 24} y={t.y + 52} width={i % 2 === 0 ? 30 : 40} height="9" rx="4.5" opacity={i % 2 === 0 ? 0.45 : 0.7} />
            </g>
          )}
        </g>
      ))}

      <rect x="616" y="372" width="328" height="180" rx="18" fill="#e8e4d8" />
      <rect x="642" y="398" width="140" height="12" rx="6" fill="#2c303a" />
      <rect x="642" y="432" width="240" height="9" rx="4.5" fill="#8b8a80" />
      <rect x="642" y="454" width="196" height="9" rx="4.5" fill="#8b8a80" />
      <rect x="642" y="496" width="90" height="28" rx="14" fill="#2c303a" />
      <circle cx="888" cy="496" r="30" fill="#8f1d1d" />
      <circle cx="888" cy="496" r="21" fill="none" stroke="#5c0e0e" strokeWidth="2.5" />
      <circle cx="888" cy="496" r="9" fill="#5c0e0e" opacity="0.6" />
    </BrowserFrame>
  );
}

function ThreatVisual() {
  return (
    <BrowserFrame bg="#f2e6dd" bar="#2b211f" chrome="#f6ede3" url="threat-engine / live">
      <rect x="64" y="108" width="104" height="36" rx="18" fill="#2b211f" />
      <circle cx="88" cy="126" r="5" fill="#ff5a36" />
      <text x="102" y="131" fontFamily={MONO} fontSize="14" letterSpacing="2" fill="#f6ede3">
        LIVE
      </text>

      <g stroke="#c84b31" fill="none">
        <circle cx="300" cy="332" r="62" strokeOpacity="0.55" strokeWidth="2.5" />
        <circle cx="300" cy="332" r="124" strokeOpacity="0.4" strokeWidth="2.5" />
        <circle cx="300" cy="332" r="186" strokeOpacity="0.26" strokeWidth="2.5" />
        <line x1="300" y1="128" x2="300" y2="536" strokeOpacity="0.18" strokeDasharray="3 9" />
        <line x1="96" y1="332" x2="504" y2="332" strokeOpacity="0.18" strokeDasharray="3 9" />
      </g>
      <path d="M300 332 L300 146 A186 186 0 0 1 461 239 Z" fill="#c84b31" opacity="0.2" />
      <line x1="300" y1="332" x2="461" y2="239" stroke="#c84b31" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="392" cy="264" r="9" fill="#c84b31" />
      <circle cx="392" cy="264" r="21" fill="none" stroke="#c84b31" strokeOpacity="0.45" strokeWidth="2.5" />
      <circle cx="232" cy="394" r="7" fill="#2b211f" />
      <circle cx="354" cy="408" r="6" fill="#c84b31" opacity="0.8" />
      <circle cx="300" cy="332" r="6" fill="#2b211f" />

      {[0, 1, 2, 3].map((i) => {
        const y = 136 + i * 98;
        const hot = i === 1;
        return (
          <g key={i}>
            <rect x="546" y={y} width="358" height="78" rx="18" fill="#fbf6ee" stroke={hot ? '#c84b31' : '#e4cdbf'} strokeWidth="2" />
            <circle cx="580" cy={y + 39} r="8" fill={hot ? '#c84b31' : '#2b211f'} />
            {hot ? <circle cx="580" cy={y + 39} r="15" fill="none" stroke="#c84b31" strokeOpacity="0.4" strokeWidth="2" /> : null}
            <rect x="606" y={y + 23} width={170 - i * 14} height="10" rx="5" fill="#2b211f" opacity="0.85" />
            <rect x="606" y={y + 44} width="120" height="8" rx="4" fill="#b9a594" />
            <rect x="820" y={y + 26} width="60" height="26" rx="13" fill={hot ? '#c84b31' : '#ead9cd'} />
            <rect x="834" y={y + 35} width="32" height="8" rx="4" fill={hot ? '#fbf6ee' : '#8f7a68'} />
          </g>
        );
      })}

      <polyline
        points="548,532 580,518 604,544 630,498 654,548 680,524 704,540 734,512 760,550 790,530 820,542 852,520 884,534 904,526"
        fill="none"
        stroke="#c84b31"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </BrowserFrame>
  );
}

function MunicipalVisual() {
  return (
    <BrowserFrame bg="#e5ede7" bar="#3a6b5c" chrome="#f2f0e4" url="city-triage / dashboard">
      <rect x="60" y="106" width="512" height="444" rx="24" fill="#f3f6f0" stroke="#cfdcd4" strokeWidth="2" />
      <g fill="#d6e4da">
        <rect x="90" y="136" width="160" height="110" rx="14" />
        <rect x="266" y="136" width="122" height="82" rx="14" />
        <rect x="404" y="136" width="140" height="142" rx="14" />
        <rect x="90" y="264" width="110" height="150" rx="14" />
        <rect x="216" y="236" width="172" height="120" rx="14" />
        <rect x="404" y="296" width="140" height="112" rx="14" />
        <rect x="90" y="432" width="200" height="88" rx="14" />
        <rect x="306" y="374" width="80" height="146" rx="14" />
        <rect x="404" y="426" width="140" height="94" rx="14" />
      </g>
      <g fill="none" stroke="#f3f6f0" strokeWidth="14" strokeLinecap="round">
        <path d="M60 252 H572" />
        <path d="M222 116 V550" />
        <path d="M388 116 V550" />
      </g>

      <path
        d="M158 196 C230 236 250 288 300 306 C350 324 352 430 404 452 C448 470 470 474 498 468"
        fill="none"
        stroke="#3a6b5c"
        strokeWidth="4"
        strokeDasharray="1 11"
        strokeLinecap="round"
      />
      <g fill="#3a6b5c">
        <circle cx="158" cy="196" r="9" />
        <circle cx="300" cy="306" r="10" />
        <circle cx="404" cy="452" r="9" />
        <circle cx="498" cy="468" r="9" />
      </g>
      <circle cx="300" cy="306" r="23" fill="none" stroke="#d4a843" strokeWidth="5" />

      <g>
        <rect x="352" y="124" width="190" height="62" rx="20" fill="#3a6b5c" />
        <path d="M380 184 L368 204 L398 186 Z" fill="#3a6b5c" />
        <rect x="374" y="144" width="110" height="9" rx="4.5" fill="#f2f0e4" opacity="0.9" />
        <rect x="374" y="161" width="70" height="9" rx="4.5" fill="#f2f0e4" opacity="0.55" />
      </g>
      <g>
        <rect x="76" y="458" width="194" height="62" rx="20" fill="#fbf8ef" stroke="#3a6b5c" strokeWidth="3" />
        <path d="M212 518 L238 538 L236 518 Z" fill="#fbf8ef" stroke="#3a6b5c" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="110" cy="489" r="10" fill="#3a6b5c" />
        <rect x="132" y="478" width="104" height="9" rx="4.5" fill="#3a6b5c" opacity="0.7" />
        <rect x="132" y="495" width="64" height="9" rx="4.5" fill="#3a6b5c" opacity="0.35" />
      </g>

      <rect x="596" y="106" width="306" height="444" rx="24" fill="#f8f6ef" stroke="#cfdcd4" strokeWidth="2" />
      <rect x="628" y="138" width="150" height="14" rx="7" fill="#3a6b5c" opacity="0.85" />
      <rect x="628" y="164" width="88" height="9" rx="4.5" fill="#a9bfb4" />

      <circle cx="748" cy="268" r="58" fill="none" stroke="#d9e5dc" strokeWidth="16" />
      <path d="M748 210 A58 58 0 1 1 695 286" fill="none" stroke="#3a6b5c" strokeWidth="16" strokeLinecap="round" />
      <text x="748" y="276" textAnchor="middle" fontSize="26" fontWeight="700" fill="#3a6b5c">
        72%
      </text>

      {[
        { y: 362, w: 174, c: '#3a6b5c' },
        { y: 404, w: 134, c: '#3a6b5c' },
        { y: 446, w: 96, c: '#d4a843' },
      ].map((b, i) => (
        <g key={i}>
          <rect x="632" y={b.y} width="234" height="14" rx="7" fill="#e0e9e2" />
          <rect x="632" y={b.y} width={b.w} height="14" rx="7" fill={b.c} />
        </g>
      ))}

      <rect x="632" y="488" width="110" height="36" rx="18" fill="#3a6b5c" />
      <circle cx="654" cy="506" r="6" fill="#f2f0e4" />
      <rect x="668" y="501" width="54" height="10" rx="5" fill="#f2f0e4" opacity="0.85" />
      <rect x="756" y="488" width="110" height="36" rx="18" fill="#d9e5dc" />
      <circle cx="778" cy="506" r="6" fill="#3a6b5c" />
      <rect x="792" y="501" width="54" height="10" rx="5" fill="#3a6b5c" opacity="0.7" />
    </BrowserFrame>
  );
}

function Wedge({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#7a5a3a" strokeWidth="3" strokeLinecap="round" fill="none">
      <path d={`M${x} ${y} L${x + 16} ${y - 7}`} />
      <path d={`M${x} ${y} L${x + 16} ${y + 6}`} />
      <path d={`M${x + 2} ${y + 2} L${x + 6} ${y + 16}`} />
    </g>
  );
}

function NeevVisual() {
  return (
    <>
      <defs>
        <pattern id="nv-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M32 0H0V32" fill="none" stroke="#d4a843" strokeOpacity="0.38" strokeWidth="1" />
        </pattern>
      </defs>
      <BrowserFrame bg="#f6f0e0" bar="#d4a843" chrome="#1b2438" url="neev / site-inspection">
        <rect x="58" y="102" width="544" height="458" rx="20" fill="url(#nv-grid)" stroke="#d4a843" strokeOpacity="0.55" strokeWidth="2" />

        <g fill="none" stroke="#1b2438" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
          <path d="M96 486 H566" strokeWidth="5" />
          <path d="M170 486 V300 L310 192 L450 300 V486" />
          <path d="M150 302 H470" strokeDasharray="10 8" strokeWidth="2.5" />
          <path d="M310 192 V486" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="6 8" />
          <rect x="268" y="376" width="82" height="110" rx="4" />
          <circle cx="334" cy="432" r="5" fill="#1b2438" />
          <rect x="196" y="336" width="58" height="56" rx="4" />
          <rect x="368" y="336" width="58" height="56" rx="4" />
          <path d="M225 336 V392 M196 364 H254 M397 336 V392 M368 364 H426" strokeWidth="2" strokeOpacity="0.45" />
        </g>

        <g stroke="#a37f26" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M170 514 H450" />
          <path d="M170 504 V524 M450 504 V524" />
          <path d="M500 300 V486" />
          <path d="M490 300 H510 M490 486 H510" />
        </g>
        <text x="310" y="542" textAnchor="middle" fontSize="21" fill="#6b5216" fontFamily={MONO}>
          8.4 m
        </text>
        <text x="524" y="398" fontSize="21" fill="#6b5216" fontFamily={MONO} transform="rotate(90 524 398)" textAnchor="middle">
          5.1 m
        </text>

        <circle cx="492" cy="196" r="36" fill="#1b2438" />
        <path d="M476 196 l11 12 l23 -27" fill="none" stroke="#fbf7ec" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="648" y="140" width="228" height="392" rx="38" fill="#1b2438" />
        <rect x="662" y="164" width="200" height="344" rx="26" fill="#fbf7ec" />
        <rect x="734" y="174" width="56" height="8" rx="4" fill="#1b2438" opacity="0.35" />

        <rect x="678" y="198" width="168" height="122" rx="14" fill="#e9e2cc" />
        <g stroke="#1b2438" strokeWidth="3" fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d="M712 298 V262 L760 232 L808 262 V298 Z" />
          <rect x="745" y="270" width="28" height="28" rx="2" />
        </g>
        <g stroke="#d4a843" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M686 222 V208 H700" />
          <path d="M838 222 V208 H824" />
          <path d="M686 298 V312 H700" />
          <path d="M838 298 V312 H824" />
        </g>

        {[0, 1].map((i) => {
          const y = 352 + i * 44;
          return (
            <g key={i}>
              <circle cx="696" cy={y} r="12" fill="#3a6b5c" />
              <path d={`M690 ${y} l4 4 l8 -9`} fill="none" stroke="#fbf7ec" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="720" y={y - 9} width={i === 0 ? 104 : 76} height="8" rx="4" fill="#1b2438" opacity="0.65" />
              <rect x="720" y={y + 5} width="60" height="7" rx="3.5" fill="#1b2438" opacity="0.3" />
            </g>
          );
        })}

        <rect x="678" y="446" width="168" height="38" rx="19" fill="#d4a843" />
        <text x="762" y="471" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1b2438" fontFamily={MONO}>
          IS 1893 &amp; IS 456
        </text>
      </BrowserFrame>
    </>
  );
}

function SawTheDeepVisual() {
  return (
    <BrowserFrame bg="#f0e4d8" bar="#7a2e2e" chrome="#f3e9dc" url="amazon kdp / the-one-who-saw-the-deep">
      <g fill="#d9b06a" opacity="0.55">
        <circle cx="112" cy="128" r="4" />
        <circle cx="508" cy="150" r="3" />
        <circle cx="540" cy="520" r="4" />
        <circle cx="110" cy="520" r="3" />
        <circle cx="874" cy="126" r="4" />
        <circle cx="856" cy="540" r="3" />
      </g>

      <g transform="rotate(-3 320 322)">
        <rect x="172" y="144" width="300" height="392" rx="8" fill="#3f1414" opacity="0.25" />
        <rect x="160" y="132" width="300" height="392" rx="8" fill="#7a2e2e" />
        <rect x="160" y="132" width="26" height="392" rx="8" fill="#5a1f1f" />
        <path d="M186 132 V524" stroke="#9a4a4a" strokeWidth="1.5" opacity="0.5" />
        <rect x="196" y="160" width="244" height="336" fill="none" stroke="#d9b06a" strokeWidth="2.5" />
        <circle cx="318" cy="240" r="30" fill="none" stroke="#d9b06a" strokeWidth="3" />
        <g stroke="#d9b06a" strokeWidth="3" strokeLinecap="round">
          <line x1="358" y1="240" x2="371" y2="240" />
          <line x1="346.3" y1="268.3" x2="355.4" y2="277.4" />
          <line x1="318" y1="280" x2="318" y2="293" />
          <line x1="289.7" y1="268.3" x2="280.6" y2="277.4" />
          <line x1="278" y1="240" x2="265" y2="240" />
          <line x1="289.7" y1="211.7" x2="280.6" y2="202.6" />
          <line x1="318" y1="200" x2="318" y2="187" />
          <line x1="346.3" y1="211.7" x2="355.4" y2="202.6" />
        </g>
        <text x="320" y="336" textAnchor="middle" fontSize="38" fontStyle="italic" fill="#f4e2c4" style={{ fontFamily: 'var(--font-instrument), Georgia, serif' }}>
          The One
        </text>
        <text x="320" y="376" textAnchor="middle" fontSize="38" fontStyle="italic" fill="#f4e2c4" style={{ fontFamily: 'var(--font-instrument), Georgia, serif' }}>
          Who Saw
        </text>
        <text x="320" y="416" textAnchor="middle" fontSize="38" fontStyle="italic" fill="#f4e2c4" style={{ fontFamily: 'var(--font-instrument), Georgia, serif' }}>
          the Deep
        </text>
        <path d="M284 438 H356" stroke="#d9b06a" strokeWidth="2" />
        <text x="320" y="468" textAnchor="middle" fontSize="13" letterSpacing="4" fill="#d9b06a" fontFamily={MONO}>
          NITYAM JAIN
        </text>
      </g>

      <g transform="rotate(2 690 334)">
        <rect x="584" y="182" width="252" height="304" rx="26" fill="#e8d3b1" stroke="#c9ab80" strokeWidth="3" />
        <rect x="600" y="198" width="220" height="272" rx="16" fill="none" stroke="#d6bd94" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3].map((col) => <Wedge key={`${row}-${col}`} x={622 + col * 48 + (row % 2) * 8} y={244 + row * 46} />),
        )}
      </g>

      <g transform="translate(822 466)">
        <circle r="42" fill="#8f1d1d" />
        <circle r="42" fill="none" stroke="#5c0e0e" strokeWidth="3" />
        <circle r="30" fill="none" stroke="#6d1414" strokeWidth="2" />
        <circle cx="-13" cy="-15" r="7" fill="#ffffff" opacity="0.13" />
        <path d="M-14 6 L0 -10 L14 6" fill="none" stroke="#5c0e0e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      </g>
    </BrowserFrame>
  );
}

function SurgeryPhaseVisual() {
  const phases = [52, 96, 140, 78, 64, 40, 30];
  const phaseX = phases.reduce<number[]>((acc, w, i) => {
    acc.push(i === 0 ? 84 : acc[i - 1] + phases[i - 1] + 4);
    return acc;
  }, []);
  const playhead = phaseX[2] + phases[2] * 0.62;
  const tools = ['grasper', 'hook', 'scissors', 'clip', 'irrigator', 'bag'];
  const active = new Set([0, 1, 4]);
  const rows = [
    { y: 196, w: 232, pct: '94%', tone: '#0f4c5c' },
    { y: 248, w: 46, pct: '9%', tone: '#7ba4aa' },
    { y: 300, w: 22, pct: '5%', tone: '#7ba4aa' },
  ];
  return (
    <BrowserFrame bg="#e7eff0" bar="#0f3b47" chrome="#f6f2e8" url="endonet-studio / phase recognition">
      <rect x="56" y="104" width="520" height="448" rx="20" fill="#132a30" />
      <ellipse cx="316" cy="306" rx="244" ry="166" fill="#43262c" />
      <ellipse cx="336" cy="288" rx="170" ry="108" fill="#5a3238" />
      <ellipse cx="206" cy="264" rx="64" ry="40" fill="#b96a63" />
      <ellipse cx="430" cy="336" rx="86" ry="52" fill="#8f4540" />
      <ellipse cx="300" cy="386" rx="110" ry="42" fill="#c9867a" opacity="0.85" />
      <path d="M164 320 C 236 286 302 300 366 330" fill="none" stroke="#d99b8f" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
      <line x1="552" y1="536" x2="396" y2="336" stroke="#cfd6d8" strokeWidth="10" strokeLinecap="round" />
      <line x1="396" y1="336" x2="366" y2="322" stroke="#e8eef0" strokeWidth="7" strokeLinecap="round" />
      <line x1="396" y1="336" x2="374" y2="350" stroke="#e8eef0" strokeWidth="7" strokeLinecap="round" />
      <circle cx="396" cy="336" r="8" fill="#9aa7aa" />

      <rect x="80" y="126" width="236" height="32" rx="16" fill="#0c1f24" opacity="0.82" />
      <text x="96" y="147" fontFamily={MONO} fontSize="14" fill="#e8eef0">
        {'PHASE 3 / 7 · DISSECTING'}
      </text>
      <text x="552" y="148" textAnchor="end" fontFamily={MONO} fontSize="14" fill="#b7c9cb">
        {'00:14:32'}
      </text>

      <rect x="80" y="490" width="472" height="40" rx="10" fill="#0c1f24" />
      {phases.map((w, i) => (
        <rect
          key={i}
          x={phaseX[i] + 2}
          y={498}
          width={w}
          height={24}
          rx="6"
          fill={i === 2 ? '#e2a08f' : i < 2 ? '#3a5b62' : '#22424b'}
        />
      ))}
      <line x1={playhead} y1="488" x2={playhead} y2="530" stroke="#f6f2e8" strokeWidth="3" />
      <circle cx={playhead} cy="488" r="5" fill="#f6f2e8" />

      <rect x="600" y="104" width="304" height="448" rx="20" fill="#f7f4ec" stroke="#c6d8da" strokeWidth="2" />
      <rect x="628" y="132" width="140" height="14" rx="7" fill="#0f4c5c" opacity="0.85" />
      <rect x="628" y="158" width="92" height="9" rx="4.5" fill="#9fb8bb" />

      {rows.map((row) => (
        <g key={row.y}>
          <rect x="628" y={row.y} width={row.y === 196 ? 120 : row.y === 248 ? 76 : 100} height="10" rx="5" fill="#0f4c5c" opacity={row.y === 196 ? 0.78 : 0.32} />
          <text x="876" y={row.y + 10} textAnchor="end" fontFamily={MONO} fontSize="13" fill="#0f4c5c">
            {row.pct}
          </text>
          <rect x="628" y={row.y + 20} width="248" height="14" rx="7" fill="#e1eaea" />
          <rect x="628" y={row.y + 20} width={row.w} height="14" rx="7" fill={row.tone} />
        </g>
      ))}

      <line x1="628" y1="356" x2="876" y2="356" stroke="#d3e0e1" strokeWidth="2" />
      <text x="628" y="382" fontFamily={MONO} fontSize="12" letterSpacing="1.5" fill="#7d9599">
        {'TOOLS DETECTED'}
      </text>
      {tools.map((tool, i) => {
        const x = 628 + (i % 3) * 86;
        const y = 396 + Math.floor(i / 3) * 40;
        const on = active.has(i);
        return (
          <g key={tool}>
            <rect x={x} y={y} width="78" height="30" rx="15" fill={on ? '#0f4c5c' : '#e4eded'} />
            <text x={x + 39} y={y + 19} textAnchor="middle" fontFamily={MONO} fontSize="11" fill={on ? '#f7f4ec' : '#7d9599'}>
              {tool}
            </text>
          </g>
        );
      })}
      <rect x="628" y="488" width="176" height="34" rx="17" fill="#0f4c5c" />
      <text x="716" y="510" textAnchor="middle" fontFamily={MONO} fontSize="13" fill="#f7f4ec">
        {'BiLSTM + HMM'}
      </text>
    </BrowserFrame>
  );
}

function CovidCtVisual() {
  const rows = [
    { label: 'COVID-19 positive', pct: '96%', w: 353, tone: '#0b7285' },
    { label: 'Normal', pct: '2%', w: 12, tone: '#8fb0b7' },
    { label: 'Non-informative', pct: '2%', w: 12, tone: '#8fb0b7' },
  ];
  return (
    <BrowserFrame bg="#eaf0f4" bar="#0b4a57" chrome="#f4f6f3" url="covid-19-ct-classifier / on-device inference">
      <rect x="56" y="104" width="392" height="448" rx="22" fill="#0d1418" />
      <g stroke="#8fb8c2" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M80 148 V128 H100" />
        <path d="M424 148 V128 H404" />
        <path d="M80 508 V528 H100" />
        <path d="M424 508 V528 H404" />
      </g>
      <text x="80" y="172" fontFamily={MONO} fontSize="13" fill="#8fb8c2">
        {'AXIAL · 512 × 512'}
      </text>

      <ellipse cx="252" cy="328" rx="150" ry="176" fill="#1c2a31" />
      <ellipse cx="192" cy="336" rx="56" ry="102" fill="#070c10" stroke="#334b55" strokeWidth="3" />
      <ellipse cx="312" cy="336" rx="56" ry="102" fill="#070c10" stroke="#334b55" strokeWidth="3" />
      <ellipse cx="252" cy="362" rx="30" ry="40" fill="#334b55" />
      <rect x="240" y="468" width="24" height="52" rx="6" fill="#334b55" />
      <g fill="#7fa3ad" opacity="0.55">
        <circle cx="176" cy="300" r="14" />
        <circle cx="206" cy="352" r="10" />
        <circle cx="300" cy="320" r="16" />
        <circle cx="326" cy="372" r="9" />
      </g>
      <circle cx="176" cy="300" r="26" fill="none" stroke="#e6a694" strokeWidth="3" />
      <circle cx="176" cy="300" r="4" fill="#e6a694" />
      <text x="80" y="522" fontFamily={MONO} fontSize="13" fill="#6b8791">
        {'no upload · runs locally'}
      </text>

      <rect x="472" y="104" width="432" height="448" rx="22" fill="#f7f8f5" stroke="#c8d8dc" strokeWidth="2" />
      <text x="504" y="142" fontFamily={MONO} fontSize="12" letterSpacing="2" fill="#7d9599">
        {'PREDICTION'}
      </text>
      <circle cx="522" cy="182" r="16" fill="#0b7285" />
      <path d="M514 182 l6 6 l11 -13" fill="none" stroke="#f7f8f5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="550" y="191" fontSize="26" fontWeight="700" fill="#0b4a57">
        COVID-19 positive
      </text>

      {rows.map((row, i) => {
        const y = 234 + i * 48;
        return (
          <g key={row.label}>
            <text x="504" y={y} fontSize="15" fontWeight="500" fill="#3b4a4e">
              {row.label}
            </text>
            <text x="872" y={y} textAnchor="end" fontFamily={MONO} fontSize="14" fill="#0b4a57">
              {row.pct}
            </text>
            <rect x="504" y={y + 12} width="368" height="12" rx="6" fill="#dfe9ec" />
            <rect x="504" y={y + 12} width={row.w} height="12" rx="6" fill={row.tone} />
          </g>
        );
      })}

      <line x1="504" y1="382" x2="872" y2="382" stroke="#d7e3e6" strokeWidth="2" />
      <rect x="504" y="402" width="170" height="34" rx="17" fill="#0b7285" />
      <text x="589" y="424" textAnchor="middle" fontFamily={MONO} fontSize="13" fill="#f7f8f5">
        {'MobileNetV3-Large'}
      </text>
      <rect x="686" y="402" width="176" height="34" rx="17" fill="#dfe9ec" />
      <text x="774" y="424" textAnchor="middle" fontFamily={MONO} fontSize="13" fill="#0b4a57">
        {'ONNX Runtime Web'}
      </text>
      <text x="504" y="472" fontFamily={MONO} fontSize="14" fill="#0b4a57">
        {'99.76% test accuracy'}
      </text>
      <text x="504" y="496" fontFamily={MONO} fontSize="13" fill="#5a7379">
        {'2,956 held-out slices'}
      </text>
      <text x="504" y="524" fontFamily={MONO} fontSize="12" fill="#8aa0a5">
        {'educational project, not a medical device'}
      </text>
    </BrowserFrame>
  );
}

function CueVisual() {
  const padLabels = ['Talk', 'Mute', 'Lamps', 'Music', 'Scene', 'Reset'];
  const channels = [
    { label: 'VOX', knob: 344, lit: 9 },
    { label: 'DRUMS', knob: 310, lit: 4 },
    { label: 'BASS', knob: 374, lit: 7 },
    { label: 'SYNTH', knob: 300, lit: 3 },
    { label: 'MST', knob: 328, lit: 6 },
  ];
  const qr: Array<{ col: number; row: number }> = [];
  for (let row = 0; row < 13; row++) {
    for (let col = 0; col < 13; col++) {
      const inFinder = (row < 4 && col < 4) || (row < 4 && col > 8) || (row > 8 && col < 4);
      if (inFinder) continue;
      if ((row * 7 + col * 5 + row * col) % 4 === 0) qr.push({ col, row });
    }
  }
  const finders = [
    { x: 634, y: 346 },
    { x: 724, y: 346 },
    { x: 634, y: 436 },
  ];
  return (
    <BrowserFrame bg="#f0ebe2" bar="#d3261b" chrome="#f7f2e8" url="cue / studio mixer">
      <rect x="56" y="98" width="536" height="112" rx="18" fill="#f7f2e8" stroke="#dad4c8" strokeWidth="2" />
      <circle cx="112" cy="154" r="30" fill="#d3261b" />
      <path d="M104 140 L130 154 L104 168 Z" fill="#f7f2e8" />
      <text x="164" y="149" fontSize="25" fontStyle="italic" fill="#17171a" style={{ fontFamily: 'var(--font-instrument), Georgia, serif' }}>
        The Swan and the Moon
      </text>
      <text x="164" y="180" fontFamily={MONO} fontSize="13" fill="#8b8880">
        {'92 BPM · A minor · 4 synthesized stems'}
      </text>

      <rect x="56" y="226" width="536" height="332" rx="20" fill="#17171a" />
      {channels.map((ch, i) => {
        const center = 128 + i * 100;
        return (
          <g key={ch.label}>
            <text x={center} y="264" textAnchor="middle" fontFamily={MONO} fontSize="12" letterSpacing="1" fill="#8b8880">
              {ch.label}
            </text>
            <rect x={center - 3} y="282" width="6" height="176" rx="3" fill="#34333a" />
            <rect x={center - 17} y={ch.knob} width="34" height="22" rx="6" fill="#f7f2e8" />
            <rect x={center - 9} y={ch.knob + 9} width="18" height="4" rx="2" fill="#d3261b" />
            {Array.from({ length: 12 }).map((_, s) => {
              const on = s < ch.lit;
              const hot = s === ch.lit - 1 && ch.lit >= 5;
              return (
                <rect
                  key={s}
                  x={center + 24}
                  y={286 + s * 14}
                  width="18"
                  height="9"
                  rx="2.5"
                  fill={on ? (hot ? '#d3261b' : '#f7f2e8') : '#2e2d33'}
                />
              );
            })}
          </g>
        );
      })}

      <rect x="608" y="98" width="296" height="206" rx="20" fill="#d3261b" />
      {padLabels.map((label, i) => {
        const x = 624 + (i % 2) * 138;
        const y = 116 + Math.floor(i / 2) * 58;
        return (
          <g key={label}>
            <rect x={x} y={y} width="126" height="44" rx="14" fill="#f7f2e8" opacity="0.95" />
            <text x={x + 63} y={y + 28} textAnchor="middle" fontFamily={MONO} fontSize="14" fill="#17171a">
              {label}
            </text>
          </g>
        );
      })}

      <rect x="608" y="320" width="296" height="238" rx="20" fill="#f7f2e8" stroke="#dad4c8" strokeWidth="2" />
      {finders.map((f) => (
        <g key={`${f.x}-${f.y}`}>
          <rect x={f.x} y={f.y} width="27" height="27" rx="4" fill="#17171a" />
          <rect x={f.x + 4} y={f.y + 4} width="19" height="19" rx="2" fill="#f7f2e8" />
          <rect x={f.x + 8} y={f.y + 8} width="11" height="11" rx="2" fill="#17171a" />
        </g>
      ))}
      {qr.map((m) => (
        <rect key={`${m.col}-${m.row}`} x={634 + m.col * 9} y={346 + m.row * 9} width="8" height="8" rx="1.5" fill="#17171a" />
      ))}
      <text x="770" y="382" fontFamily={MONO} fontSize="12" letterSpacing="1.5" fill="#8b8880">
        {'ROOM'}
      </text>
      <text x="770" y="430" fontFamily={MONO} fontSize="38" fontWeight="700" fill="#17171a">
        K7Q2
      </text>
      <text x="770" y="462" fontFamily={MONO} fontSize="12" fill="#8b8880">
        {'scan to pair'}
      </text>
      <text x="770" y="480" fontFamily={MONO} fontSize="12" fill="#8b8880">
        {'a spare phone'}
      </text>
      <text x="634" y="528" fontFamily={MONO} fontSize="12" fill="#8b8880">
        {'phone in the drawer → control deck'}
      </text>
    </BrowserFrame>
  );
}

function InkPortfolioVisual() {
  const inks = ['#1b2560', '#2343c4', '#ff5a36', '#1f7a4d'];
  return (
    <>
      <defs>
        <pattern id="ip-dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="#d8d0bf" />
        </pattern>
      </defs>
      <BrowserFrame bg="#f6f2e9" bar="#16161a" chrome="#f3efe4" url="nityam-portfolio.wasmer.app">
        <rect x="0" y="58" width="960" height="542" fill="url(#ip-dots)" />
        <text x="88" y="148" fontFamily={MONO} fontSize="22" fill="#6c675d">
          {"hi, i'm nityam,"}
        </text>
        <text
          x="70"
          y="326"
          fontSize="186"
          fontWeight="700"
          fill="#1b2560"
          transform="rotate(-4 320 280)"
          style={{ fontFamily: "var(--font-hand), 'Segoe Print', cursive" }}
        >
          portfolio
        </text>
        <path
          d="M104 356 C 196 336 236 380 330 362 S 478 334 598 360 S 690 372 706 352"
          fill="none"
          stroke="#ff5a36"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M150 388 C 230 374 288 398 380 386"
          fill="none"
          stroke="#ff5a36"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <text
          x="90"
          y="438"
          fontSize="30"
          fontStyle="italic"
          fill="#16161a"
          style={{ fontFamily: 'var(--font-instrument), Georgia, serif' }}
        >
          I build systems that stay resilient—
        </text>
        <text
          x="90"
          y="476"
          fontSize="30"
          fontStyle="italic"
          fill="#16161a"
          style={{ fontFamily: 'var(--font-instrument), Georgia, serif' }}
        >
          and feel human.
        </text>

        {inks.map((ink, i) => (
          <circle key={ink} cx={104 + i * 36} cy={522} r="13" fill={ink} />
        ))}
        <circle cx="104" cy="522" r="19" fill="none" stroke="#16161a" strokeWidth="2.5" />
        <text x="240" y="528" fontFamily={MONO} fontSize="13" fill="#6c675d">
          {'four inks · click the bottle'}
        </text>

        <rect x="792" y="170" width="88" height="30" rx="10" fill="#16161a" />
        <rect x="808" y="198" width="56" height="44" rx="8" fill="#f0e9da" stroke="#16161a" strokeWidth="3" />
        <rect x="764" y="238" width="144" height="214" rx="26" fill="#f0e9da" stroke="#16161a" strokeWidth="3" />
        <rect x="776" y="352" width="120" height="88" rx="14" fill="#1b2560" />
        <rect x="796" y="294" width="80" height="40" rx="8" fill="#f6f2e9" stroke="#16161a" strokeWidth="2" />
        <text x="836" y="320" textAnchor="middle" fontFamily={MONO} fontSize="13" fill="#16161a">
          INK
        </text>
      </BrowserFrame>
    </>
  );
}

function ProfileVisual() {
  const badges = [
    { label: 'RED TEAM', x: 76, y: 402, w: 92 },
    { label: 'AI', x: 176, y: 402, w: 44 },
    { label: 'APPLIED AI', x: 76, y: 438, w: 102 },
    { label: 'WEB', x: 186, y: 438, w: 56 },
    { label: 'TOKYO, JP', x: 76, y: 474, w: 100 },
  ];
  const langs = [
    { label: 'Python', w: 237, color: '#d3261b', segX: 364, dotX: 370 },
    { label: 'TypeScript', w: 165, color: '#141312', segX: 601, dotX: 524 },
    { label: 'CSS', w: 72, color: '#96938c', segX: 766, dotX: 690 },
  ];
  return (
    <BrowserFrame bg="#f4f0e8" bar="#141312" chrome="#f4f0e8" url="github.com/N1tyamz — README.md">
      <rect x="56" y="96" width="848" height="150" rx="18" fill="#141312" />
      <rect x="92" y="118" width="88" height="26" rx="13" fill="#d3261b" />
      <text x="136" y="136" textAnchor="middle" fontFamily={MONO} fontSize="11" letterSpacing="1" fill="#f4f0e8">
        {'RED TEAM'}
      </text>
      <text x="92" y="196" fontSize="42" fontWeight="700" fill="#f4f0e8">
        Nityam Jain
      </text>
      <text x="92" y="226" fontFamily={MONO} fontSize="14" fill="#96938c">
        {'Forlàn · @N1tyamz · Red Team, Applied AI & Web Systems'}
      </text>
      <text x="876" y="136" textAnchor="end" fontFamily={MONO} fontSize="11" letterSpacing="1" fill="#96938c">
        {'PROFILE README'}
      </text>

      <rect x="56" y="270" width="260" height="274" rx="18" fill="#ffffff" stroke="#e0dbd0" strokeWidth="2" />
      <circle cx="116" cy="334" r="34" fill="#141312" />
      <text x="116" y="343" textAnchor="middle" fontSize="24" fontWeight="700" fill="#f4f0e8">
        NJ
      </text>
      <rect x="166" y="314" width="110" height="12" rx="6" fill="#141312" opacity="0.85" />
      <rect x="166" y="336" width="74" height="9" rx="4.5" fill="#a8a49b" />
      <line x1="76" y1="388" x2="296" y2="388" stroke="#eae5da" strokeWidth="2" />
      {badges.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={b.y} width={b.w} height="26" rx="13" fill="none" stroke="#d3261b" strokeWidth="2" />
          <text x={b.x + b.w / 2} y={b.y + 17} textAnchor="middle" fontFamily={MONO} fontSize="11" fill="#d3261b">
            {b.label}
          </text>
        </g>
      ))}

      <rect x="340" y="270" width="564" height="164" rx="18" fill="#ffffff" stroke="#e0dbd0" strokeWidth="2" />
      <text x="364" y="300" fontFamily={MONO} fontSize="12" letterSpacing="1.5" fill="#96938c">
        {'SELECTED PROJECTS'}
      </text>
      {[0, 1, 2].map((i) => {
        const x = 364 + i * 180;
        return (
          <g key={i}>
            <rect x={x} y="318" width="160" height="104" rx="12" fill="#141312" />
            <rect x={x + 16} y="334" width="22" height="8" rx="4" fill="#d3261b" />
            <rect x={x + 16} y="354" width={i === 1 ? 108 : 96} height="10" rx="5" fill="#f4f0e8" opacity="0.9" />
            <rect x={x + 16} y="374" width="70" height="8" rx="4" fill="#96938c" />
            <rect x={x + 16} y="392" width="48" height="16" rx="8" fill="#d3261b" />
          </g>
        );
      })}

      <rect x="340" y="450" width="564" height="94" rx="18" fill="#ffffff" stroke="#e0dbd0" strokeWidth="2" />
      <text x="364" y="480" fontFamily={MONO} fontSize="12" letterSpacing="1.5" fill="#96938c">
        {'TOP LANGUAGES'}
      </text>
      <rect x="364" y="494" width="516" height="14" rx="7" fill="#ece7dc" />
      {langs.map((l) => (
        <rect key={l.label} x={l.segX} y="494" width={l.w} height="14" rx="7" fill={l.color} />
      ))}
      {langs.map((l) => (
        <g key={l.label}>
          <circle cx={l.dotX} cy="524" r="5" fill={l.color} />
          <text x={l.dotX + 12} y="528" fontFamily={MONO} fontSize="12" fill="#3f3c36">
            {l.label}
          </text>
        </g>
      ))}
    </BrowserFrame>
  );
}

const VISUALS: Record<WorkId, () => ReactNode> = {
  'surgery-phase': SurgeryPhaseVisual,
  'covid-ct': CovidCtVisual,
  'ransomware-soc': RansomwareVisual,
  'threat-detection': ThreatVisual,
  'qadam-hub': QadamVisual,
  'municipal-triage': MunicipalVisual,
  neev: NeevVisual,
  cue: CueVisual,
  'ink-portfolio': InkPortfolioVisual,
  'github-profile': ProfileVisual,
  'saw-the-deep': SawTheDeepVisual,
};

export function WorkVisual({ id }: { id: WorkId }) {
  const Visual = VISUALS[id];
  return (
    <svg viewBox="0 0 960 600" aria-hidden="true" focusable="false">
      <Visual />
    </svg>
  );
}
