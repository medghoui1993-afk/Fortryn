/*
 * Animated backdrop for "Your settings never leave your phone".
 * A faint phone with the user's rules (little switches) orbiting it: they keep
 * moving and flipping, but they never drift away from the phone. Pure SVG + CSS,
 * decorative only, and still when the visitor prefers reduced motion.
 */
const CX = 930;
const CY = 300;

type Sw = { a: number; on: boolean; d: number };
const INNER: Sw[] = [
  { a: 0, on: true, d: 0 },
  { a: 90, on: false, d: 1.4 },
  { a: 180, on: true, d: 2.8 },
  { a: 270, on: false, d: 4.2 },
];
const OUTER: Sw[] = [
  { a: 30, on: false, d: 0.7 },
  { a: 102, on: true, d: 2.1 },
  { a: 174, on: false, d: 3.5 },
  { a: 246, on: true, d: 4.9 },
  { a: 318, on: false, d: 6.3 },
];

function orbit(list: Sw[], r: number, cls: string) {
  return (
    <g className={`tb-orbit ${cls}`}>
      {list.map(({ a, on, d }, i) => {
        const rad = (a * Math.PI) / 180;
        const x = CX + r * Math.cos(rad);
        const y = CY + r * Math.sin(rad);
        return (
          <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
            <g className={`tb-sw ${cls}`}>
              <rect x="-22" y="-12" width="44" height="24" rx="12" className="tb-track" />
              <circle r="8" className={`tb-knob${on ? " on" : ""}`} style={{ animationDelay: `${d}s` }} />
            </g>
          </g>
        );
      })}
    </g>
  );
}

export function TrustBackdrop() {
  return (
    <svg className="trust-anim" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g className="tb-pulse">
        <circle cx={CX} cy={CY} r="140" />
      </g>
      <g className="tb-pulse tb-pulse-2">
        <circle cx={CX} cy={CY} r="140" />
      </g>
      <circle cx={CX} cy={CY} r="200" className="tb-ring" />
      <circle cx={CX} cy={CY} r="290" className="tb-ring" />
      {orbit(INNER, 200, "tb-in")}
      {orbit(OUTER, 290, "tb-out")}
      <g className="tb-phone">
        <g transform={`rotate(-8 ${CX} ${CY})`}>
          <rect x={CX - 78} y={CY - 145} width="156" height="290" rx="28" className="tb-body" />
          <rect x={CX - 66} y={CY - 131} width="132" height="262" rx="20" className="tb-screen" />
          <circle cx={CX} cy={CY - 118} r="4" className="tb-cam" />
          {/* the rules, saved on the phone */}
          {[0, 1, 2].map((n) => (
            <g key={n} transform={`translate(${CX - 46} ${CY - 70 + n * 52})`}>
              <rect width="44" height="10" rx="5" className="tb-line" />
              <rect x="56" y="-7" width="40" height="24" rx="12" className="tb-track" />
              <circle cx={n === 1 ? 68 : 84} cy="5" r="8" className={`tb-knob${n === 1 ? "" : " on"}`} />
            </g>
          ))}
          {/* padlock */}
          <g transform={`translate(${CX} ${CY + 98})`}>
            <path d="M-9 -6v-6a9 9 0 0 1 18 0v6" className="tb-stroke" />
            <rect x="-14" y="-6" width="28" height="22" rx="6" className="tb-fill" />
          </g>
        </g>
      </g>
    </svg>
  );
}
