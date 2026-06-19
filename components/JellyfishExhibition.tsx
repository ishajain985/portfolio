// Illustration of the 7-jellyfish exhibition
// Whimsical watercolor style matching the slug illustrations

// Each jellyfish has a translucent bell, trailing tentacles, and a soft glow
// They hang at slightly different heights like a real exhibit

const JELLIES = [
  { cx: 80,  cy: 110, r: 42, body: "#C0D8F0", rim: "#7BBFBC", glow: "#A0C8E8", tentacleBase: "#90B8D8" },
  { cx: 195, cy: 88,  r: 52, body: "#E8C0D8", rim: "#D44A8A", glow: "#D8A0C0", tentacleBase: "#C890B0" },
  { cx: 320, cy: 118, r: 38, body: "#C8E8C0", rim: "#4A9B50", glow: "#A8D8A0", tentacleBase: "#88B880" },
  { cx: 430, cy: 80,  r: 56, body: "#F0D8C0", rim: "#D4956A", glow: "#E8C0A0", tentacleBase: "#C8A080" },
  { cx: 560, cy: 105, r: 44, body: "#D8C8F0", rim: "#7C4DFF", glow: "#C0A8E8", tentacleBase: "#A888D0" },
  { cx: 670, cy: 88,  r: 50, body: "#F0E8C0", rim: "#C9A84C", glow: "#E8D890", tentacleBase: "#C8B870" },
  { cx: 790, cy: 115, r: 40, body: "#F0C0C8", rim: "#E84A7A", glow: "#E8A0A8", tentacleBase: "#D08090" },
];

interface Jelly {
  cx: number; cy: number; r: number;
  body: string; rim: string; glow: string; tentacleBase: string;
}

function Jellyfish({ j, idx }: { j: Jelly; idx: number }) {
  const { cx, cy, r, body, rim, glow, tentacleBase } = j;
  const bellBottom = cy + r * 0.55;

  // 6–9 tentacles per jelly, varying length
  const tentacleCount = 5 + (idx % 4);
  const tentacleLength = r * 2.8 + (idx % 3) * 20;

  return (
    <g key={idx}>
      {/* hanging thread */}
      <line x1={cx} y1={0} x2={cx} y2={cy - r * 0.85}
        stroke="rgba(234,242,255,0.25)" strokeWidth="0.8" strokeDasharray="3 3"/>

      {/* outer glow */}
      <ellipse cx={cx} cy={cy} rx={r + 8} ry={r * 0.65 + 6}
        fill={glow} opacity="0.2"/>

      {/* bell — flat half-sphere shape */}
      <path
        d={`M ${cx - r} ${cy} Q ${cx - r} ${cy - r * 1.1} ${cx} ${cy - r * 1.15} Q ${cx + r} ${cy - r * 1.1} ${cx + r} ${cy} Q ${cx + r * 0.8} ${cy + r * 0.55} ${cx} ${cy + r * 0.6} Q ${cx - r * 0.8} ${cy + r * 0.55} ${cx - r} ${cy} Z`}
        fill={body} opacity="0.82"
        stroke={rim} strokeWidth="1.2"
      />

      {/* inner bell texture — radial lines */}
      {[0.25, 0.5, 0.75].map((frac, i) => (
        <path key={i}
          d={`M ${cx} ${cy - r * 1.12} Q ${cx + r * frac * 0.9} ${cy - r * 0.4} ${cx + r * frac} ${cy + r * 0.55}`}
          stroke={rim} strokeWidth="0.6" opacity="0.3" fill="none"/>
      ))}
      {[0.25, 0.5, 0.75].map((frac, i) => (
        <path key={i}
          d={`M ${cx} ${cy - r * 1.12} Q ${cx - r * frac * 0.9} ${cy - r * 0.4} ${cx - r * frac} ${cy + r * 0.55}`}
          stroke={rim} strokeWidth="0.6" opacity="0.3" fill="none"/>
      ))}

      {/* inner lighter dome highlight */}
      <ellipse cx={cx - r * 0.22} cy={cy - r * 0.55}
        rx={r * 0.38} ry={r * 0.28}
        fill="rgba(255,255,255,0.28)" style={{ transform: "rotate(-20deg)", transformOrigin: `${cx - r * 0.22}px ${cy - r * 0.55}px` }}/>

      {/* oral arms / frilly underskirt */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = ((i / 8) * Math.PI) + 0.1;
        const x1 = cx + Math.cos(angle) * r * 0.7;
        const x2 = cx + Math.cos(angle + 0.3) * r * 0.4;
        return (
          <path key={i}
            d={`M ${x1} ${bellBottom} Q ${x2} ${bellBottom + 14} ${cx + Math.cos(angle + 0.15) * r * 0.5} ${bellBottom + 22}`}
            stroke={rim} strokeWidth="1.2" opacity="0.55" fill="none" strokeLinecap="round"/>
        );
      })}

      {/* trailing tentacles */}
      {Array.from({ length: tentacleCount }).map((_, i) => {
        const spread = r * 1.6;
        const xOff = -spread / 2 + (i / (tentacleCount - 1)) * spread;
        const wobble = (i % 2 === 0 ? 1 : -1) * (18 + i * 4);
        const len = tentacleLength * (0.7 + (i % 3) * 0.2);
        return (
          <path key={i}
            d={`M ${cx + xOff} ${bellBottom + 15} Q ${cx + xOff + wobble} ${bellBottom + len * 0.4} ${cx + xOff - wobble * 0.5} ${bellBottom + len * 0.7} Q ${cx + xOff + wobble * 0.3} ${bellBottom + len}`}
            stroke={tentacleBase} strokeWidth="0.9" opacity={0.5 - i * 0.02}
            fill="none" strokeLinecap="round"/>
        );
      })}
    </g>
  );
}

export default function JellyfishExhibition({ mini = false }: { mini?: boolean }) {
  if (mini) {
    return (
      <svg viewBox="0 0 880 480" width={260} height={140} style={{ display: "block" }}>
        <rect x="20" y="8" width="840" height="5" rx="2.5" fill="rgba(234,242,255,0.2)"/>
        {JELLIES.map((j, i) => (
          <circle key={i} cx={j.cx} cy={8} r="3" fill="rgba(234,242,255,0.3)"/>
        ))}
        {JELLIES.map((j, i) => <Jellyfish key={i} j={j} idx={i}/>)}
      </svg>
    );
  }

  return (
    <div style={{
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(234,242,255,0.1)",
      borderRadius: 18,
      overflow: "hidden",
      padding: "0.5rem 1rem 1rem",
    }}>
      <svg viewBox="0 0 880 520" style={{ width: "100%", height: "auto", display: "block" }}>
        {/* gallery ceiling bar */}
        <rect x="20" y="8" width="840" height="6" rx="3"
          fill="rgba(234,242,255,0.2)"/>
        {/* hanging wire dots */}
        {JELLIES.map((j, i) => (
          <circle key={i} cx={j.cx} cy={8} r="3.5"
            fill="rgba(234,242,255,0.35)"/>
        ))}

        {/* subtle floor gradient */}
        <rect x="0" y="440" width="880" height="80" rx="0"
          fill="url(#floorGrad)" opacity="0.15"/>
        <defs>
          <radialGradient id="floorGrad" cx="50%" cy="0%" r="100%">
            <stop offset="0%" stopColor="rgba(234,242,255,0.4)"/>
            <stop offset="100%" stopColor="transparent"/>
          </radialGradient>
        </defs>

        {/* each jellyfish */}
        {JELLIES.map((j, i) => <Jellyfish key={i} j={j} idx={i}/>)}

        {/* label */}
        <text x="440" y="506" textAnchor="middle"
          style={{ fontFamily: "var(--font-caveat), cursive", fontSize: 16 }}
          fill="rgba(234,242,255,0.3)">
          7 soft robotic jellyfish · Ecoflex-30 + Ecoflex-50 · pneumatic actuation
        </text>
      </svg>
    </div>
  );
}
