import type { ArtKind } from "@/lib/products";

type Props = { kind: ArtKind; tone?: "light" | "dark"; className?: string };

/** Original vector product illustrations — placeholders until real photography exists. */
export default function DeviceArt({ kind, tone = "light", className }: Props) {
  const body = tone === "light" ? "#dfe5f3" : "#2a3138";
  const edge = tone === "light" ? "#aab5d2" : "#4a5862";
  const ink = tone === "light" ? "#1b2027" : "#0b0c0e";
  const accent = "#ff5c8a";
  const lime = "#c8f560";

  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id={`g-${kind}-${tone}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={tone === "light" ? "#f4f7ff" : "#3a444d"} />
          <stop offset="1" stopColor={body} />
        </linearGradient>
      </defs>
      {kind === "recorder" && (
        <g transform="rotate(-8 120 120)">
          <rect x="56" y="24" width="128" height="192" rx="14" fill={`url(#g-${kind}-${tone})`} stroke={edge} />
          <circle cx="120" cy="108" r="46" fill="none" stroke={edge} strokeWidth="2" />
          <circle cx="120" cy="108" r="18" fill={ink} />
          <circle cx="120" cy="108" r="3" fill={lime} />
          <rect x="132" y="38" width="42" height="18" rx="3" fill={ink} />
          <rect x="137" y="43" width="22" height="3" fill={lime} />
          <rect x="68" y="168" width="32" height="32" rx="6" fill={edge} />
          <rect x="106" y="168" width="32" height="32" rx="6" fill={edge} />
          <rect x="144" y="168" width="32" height="32" rx="6" fill={edge} />
          <circle cx="84" cy="184" r="4" fill={accent} />
        </g>
      )}
      {kind === "wallet" && (
        <g>
          <rect x="52" y="48" width="136" height="150" rx="12" fill={`url(#g-${kind}-${tone})`} stroke={edge} />
          <rect x="68" y="112" width="64" height="62" rx="6" fill={ink} />
          <rect x="76" y="124" width="36" height="3" fill={lime} />
          <rect x="76" y="134" width="48" height="3" fill={lime} opacity=".5" />
          <rect x="146" y="76" width="30" height="30" rx="7" fill={ink} stroke={edge} />
          <circle cx="161" cy="91" r="6" fill="none" stroke={lime} />
          {[[62, 60], [178, 60], [62, 186], [178, 186]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="2.5" fill={edge} />
          ))}
          <text x="68" y="76" fontSize="9" fontFamily="monospace" letterSpacing="2" fill={edge}>GUAVAA ZERO</text>
        </g>
      )}
      {kind === "radio" && (
        <g>
          <line x1="170" y1="62" x2="206" y2="12" stroke={edge} strokeWidth="3" strokeLinecap="round" />
          <rect x="36" y="62" width="168" height="130" rx="18" fill={`url(#g-${kind}-${tone})`} stroke={edge} />
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={i} x1="54" x2="118" y1={90 + i * 12} y2={90 + i * 12} stroke={edge} strokeWidth="3" strokeLinecap="round" />
          ))}
          <circle cx="160" cy="116" r="26" fill={ink} />
          <circle cx="160" cy="116" r="22" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="3 4" />
          <line x1="160" y1="116" x2="172" y2="102" stroke={lime} strokeWidth="3" strokeLinecap="round" />
          <rect x="140" y="158" width="48" height="10" rx="3" fill={ink} />
          <rect x="144" y="161" width="20" height="4" fill={lime} />
        </g>
      )}
      {kind === "terminal" && (
        <g>
          <rect x="30" y="52" width="180" height="140" rx="14" fill={`url(#g-${kind}-${tone})`} stroke={edge} />
          <rect x="44" y="66" width="152" height="68" rx="6" fill={ink} />
          <text x="52" y="86" fontSize="10" fontFamily="monospace" fill={lime}>$ guava boot --retro</text>
          <text x="52" y="102" fontSize="10" fontFamily="monospace" fill={lime} opacity=".7">ok. all systems 1985.</text>
          <rect x="52" y="110" width="7" height="11" fill={accent} />
          {Array.from({ length: 3 }).map((_, r) =>
            Array.from({ length: 10 }).map((_, c) => (
              <rect key={`${r}-${c}`} x={46 + c * 15.4} y={144 + r * 14} width="11" height="9" rx="2" fill={edge} />
            ))
          )}
        </g>
      )}
      {kind === "watch" && (
        <g>
          <rect x="94" y="14" width="52" height="212" rx="12" fill={edge} />
          <rect x="52" y="62" width="136" height="116" rx="28" fill={`url(#g-${kind}-${tone})`} stroke={edge} />
          <rect x="66" y="76" width="108" height="88" rx="18" fill={ink} />
          <text x="120" y="130" textAnchor="middle" fontSize="34" fontFamily="monospace" fontWeight="700" fill={lime}>12:48</text>
          <text x="120" y="150" textAnchor="middle" fontSize="9" fontFamily="monospace" letterSpacing="2" fill={accent}>MON 14 DEC</text>
          <rect x="188" y="104" width="8" height="24" rx="3" fill={edge} />
        </g>
      )}
      {kind === "minipc" && (
        <g>
          <ellipse cx="120" cy="196" rx="84" ry="12" fill={ink} opacity=".15" />
          <path d="M52 92 L188 92 L204 118 L36 118 Z" fill={tone === "light" ? "#f4f7ff" : "#3a444d"} stroke={edge} />
          <rect x="36" y="118" width="168" height="62" rx="9" fill={`url(#g-${kind}-${tone})`} stroke={edge} />
          <rect x="52" y="140" width="26" height="9" rx="3" fill={ink} />
          <rect x="84" y="140" width="26" height="9" rx="3" fill={ink} />
          <rect x="116" y="140" width="14" height="9" rx="3" fill={ink} />
          <circle cx="182" cy="144" r="4" fill={lime} />
          <text x="52" y="168" fontSize="9" fontFamily="monospace" letterSpacing="3" fill={edge}>MIND 2</text>
        </g>
      )}
      {kind === "sbc" && (
        <g>
          <ellipse cx="120" cy="198" rx="84" ry="10" fill={ink} opacity=".15" />
          <rect x="34" y="62" width="172" height="124" rx="10" fill={tone === "light" ? "#2a3138" : "#1b2127"} stroke={edge} />
          <rect x="50" y="78" width="70" height="56" rx="4" fill={edge} />
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={i} x1={56 + i * 9} x2={56 + i * 9} y1="82" y2="130" stroke={ink} strokeWidth="2" opacity=".5" />
          ))}
          <rect x="132" y="82" width="30" height="30" rx="3" fill={ink} stroke={lime} strokeWidth="1.5" />
          <rect x="168" y="82" width="24" height="14" rx="2" fill={edge} />
          <rect x="168" y="102" width="24" height="14" rx="2" fill={edge} />
          <rect x="50" y="146" width="40" height="28" rx="3" fill={edge} />
          <rect x="132" y="130" width="60" height="6" rx="2" fill={accent} />
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x={98 + i * 9} y="152" width="5" height="22" rx="1" fill="#d9b44a" />
          ))}
          {[[40, 68], [200, 68], [40, 180], [200, 180]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="3" fill={ink} stroke={edge} />
          ))}
        </g>
      )}
      {kind === "dac" && (
        <g>
          <ellipse cx="120" cy="190" rx="84" ry="10" fill={ink} opacity=".15" />
          <rect x="30" y="88" width="180" height="90" rx="10" fill={`url(#g-${kind}-${tone})`} stroke={edge} />
          <circle cx="82" cy="133" r="26" fill={ink} stroke={edge} strokeWidth="2" />
          <line x1="82" y1="133" x2="94" y2="119" stroke={lime} strokeWidth="3" strokeLinecap="round" />
          <circle cx="152" cy="118" r="8" fill={ink} stroke={edge} />
          <circle cx="152" cy="118" r="3" fill={edge} />
          <circle cx="178" cy="118" r="11" fill={ink} stroke={edge} />
          <circle cx="178" cy="118" r="5" fill={edge} />
          <rect x="140" y="146" width="58" height="8" rx="3" fill={ink} />
          <rect x="144" y="148" width="24" height="4" fill={accent} />
          <text x="42" y="104" fontSize="8" fontFamily="monospace" letterSpacing="2" fill={edge}>TONE2 PRO</text>
        </g>
      )}
      {kind === "phone" && (
        <g>
          <ellipse cx="120" cy="222" rx="50" ry="6" fill={ink} opacity=".15" />
          <rect x="68" y="14" width="104" height="204" rx="18" fill={tone === "light" ? "#2a3138" : "#1b2127"} stroke={edge} strokeWidth="2" />
          {[[68, 14], [172, 14], [68, 218], [172, 218]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x + (x < 120 ? 10 : -10)} cy={y + (y < 100 ? 10 : -10)} r="7" fill={accent} opacity=".9" />
          ))}
          <rect x="78" y="30" width="84" height="164" rx="8" fill={ink} />
          <rect x="86" y="44" width="48" height="6" rx="2" fill={lime} />
          <rect x="86" y="58" width="68" height="4" rx="2" fill={edge} opacity=".6" />
          <rect x="86" y="68" width="56" height="4" rx="2" fill={edge} opacity=".6" />
          <circle cx="120" cy="150" r="22" fill="none" stroke={lime} strokeWidth="2" strokeDasharray="4 5" />
          <circle cx="120" cy="150" r="5" fill={accent} />
        </g>
      )}
      {kind === "speaker" && (
        <g>
          <ellipse cx="120" cy="196" rx="76" ry="14" fill={ink} opacity=".15" />
          <rect x="48" y="48" width="144" height="148" rx="56" fill={`url(#g-${kind}-${tone})`} stroke={edge} />
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 7 }).map((_, c) => (
              <circle key={`${r}-${c}`} cx={72 + c * 16 + (r % 2) * 8} cy={74 + r * 15} r="3" fill={edge} />
            ))
          )}
          <rect x="48" y="164" width="144" height="8" fill={accent} opacity=".85" />
        </g>
      )}
    </svg>
  );
}
