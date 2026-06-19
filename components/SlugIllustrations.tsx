// 15 hand-drawn SVG slugs inspired by Cinamoncune
// Each has: blobby body · thin dark outline · watercolor-feel fill · white dot markings · unique flower/plant

import React from "react";

// ── shared helpers ────────────────────────────────────────────

function Dots({ positions }: { positions: [number, number][] }) {
  return <>
    {positions.map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="1.8" fill="white" opacity="0.55"/>
    ))}
  </>;
}

// ── 15 unique slug components ─────────────────────────────────

// 0 — Black slug with dandelion-like flower
export function Slug0({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 100 105" width={w} height={w * 1.05} fill="none">
    <path d="M36 52 Q34 36 36 20" stroke="#5A7A50" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M36 30 Q26 24 23 17" stroke="#5A7A50" strokeWidth="1.3" strokeLinecap="round"/>
    {/* dandelion */}
    {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i) => (
      <g key={i} transform={`translate(36,18) rotate(${a})`}>
        <line x1="0" y1="0" x2="0" y2="-9" stroke="#C4A020" strokeWidth="0.9"/>
        <circle cx="0" cy="-9" r="1.4" fill="#F0C840" opacity="0.85"/>
      </g>
    ))}
    <circle cx="36" cy="18" r="3" fill="#E8B820" opacity="0.7"/>
    {/* body */}
    <path d="M8 76 Q6 55 18 44 Q32 34 54 38 Q70 42 72 54 Q74 66 62 72 Q42 80 8 76Z"
      fill="#2C2C1A" opacity="0.88"/>
    <Dots positions={[[20,62],[32,58],[44,62],[55,58]]}/>
    <circle cx="60" cy="46" r="4" fill="white" opacity="0.92"/>
    <circle cx="61" cy="46" r="2.4" fill="#111"/>
    <circle cx="62" cy="45" r="0.8" fill="white"/>
    <path d="M56 40 Q54 32 55 25" stroke="#2C2C1A" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M63 40 Q65 32 63 25" stroke="#2C2C1A" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="55" cy="25" r="1.8" fill="#2C2C1A"/>
    <circle cx="63" cy="25" r="1.8" fill="#2C2C1A"/>
  </svg>;
}

// 1 — Brown spotted slug with blue flower
export function Slug1({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 100 105" width={w} height={w * 1.05} fill="none">
    <path d="M40 52 Q38 36 40 18" stroke="#6A8A5A" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M40 32 Q32 26 30 18" stroke="#6A8A5A" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M40 40 Q50 32 52 24" stroke="#6A8A5A" strokeWidth="1.3" strokeLinecap="round"/>
    {/* blue cluster flowers */}
    {[[-6,-2],[0,-6],[6,-2],[3,4],[-3,4]].map(([dx,dy],i) => (
      <circle key={i} cx={40+dx} cy={14+dy} r="3.5" fill="#4A8FD8" opacity="0.85"/>
    ))}
    <circle cx="40" cy="14" r="2" fill="#EAF2FF" opacity="0.7"/>
    {/* deer-spotted body */}
    <path d="M6 75 Q4 54 16 43 Q30 33 54 37 Q72 41 74 54 Q76 67 62 73 Q40 82 6 75Z"
      fill="#8B6040" opacity="0.88"/>
    {[18,30,42,52].map((x,i) => (
      <circle key={i} cx={x} cy={58+i%2*4} r="3" fill="#C49060" opacity="0.55"/>
    ))}
    <Dots positions={[[22,64],[34,60],[48,64]]}/>
    <circle cx="61" cy="45" r="4" fill="white" opacity="0.92"/>
    <circle cx="62" cy="45" r="2.4" fill="#1A0A00"/>
    <circle cx="63" cy="44" r="0.8" fill="white"/>
    <path d="M57 39 Q55 31 56 24" stroke="#5A3020" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M64 39 Q66 31 64 24" stroke="#5A3020" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="56" cy="24" r="1.8" fill="#5A3020"/>
    <circle cx="64" cy="24" r="1.8" fill="#5A3020"/>
  </svg>;
}

// 2 — Orange slug with rose
export function Slug2({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 100 100" width={w} height={w} fill="none">
    <path d="M42 50 Q40 35 42 20" stroke="#7A9A5A" strokeWidth="1.8" strokeLinecap="round"/>
    {/* rose */}
    {[0,60,120,180,240,300].map((a,i) => (
      <path key={i}
        d={`M42,14 Q${42+Math.cos((a-30)*Math.PI/180)*10} ${14+Math.sin((a-30)*Math.PI/180)*10} ${42+Math.cos(a*Math.PI/180)*10} ${14+Math.sin(a*Math.PI/180)*10}`}
        fill="#D44A7A" opacity="0.82" stroke="#B02050" strokeWidth="0.4"/>
    ))}
    <circle cx="42" cy="14" r="5" fill="#E86A90" opacity="0.9"/>
    <circle cx="42" cy="14" r="2.5" fill="#B02050" opacity="0.7"/>
    {/* orange body — tall arched */}
    <path d="M4 72 Q2 48 18 36 Q34 24 58 28 Q76 32 78 48 Q80 64 64 70 Q40 80 4 72Z"
      fill="#E87830" opacity="0.88"/>
    <Dots positions={[[16,60],[28,54],[42,58],[55,54]]}/>
    <circle cx="65" cy="40" r="4.2" fill="white" opacity="0.92"/>
    <circle cx="66" cy="40" r="2.5" fill="#200800"/>
    <circle cx="67" cy="39" r="0.8" fill="white"/>
    <path d="M60 33 Q58 25 59 18" stroke="#5A2810" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M67 33 Q69 25 67 18" stroke="#5A2810" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="59" cy="18" r="1.8" fill="#5A2810"/>
    <circle cx="67" cy="18" r="1.8" fill="#5A2810"/>
  </svg>;
}

// 3 — Pink slug with dragonfly + carrot plant
export function Slug3({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 110 110" width={w} height={w} fill="none">
    {/* carrot stem */}
    <path d="M30 58 Q28 40 30 22" stroke="#6A9A4A" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M30 38 Q18 28 12 20" stroke="#6A9A4A" strokeWidth="2" strokeLinecap="round"/>
    <path d="M12 20 Q8 14 10 8 Q14 4 18 10" fill="#E8882A" stroke="#5A3810" strokeWidth="0.8"/>
    {/* dragonfly on stem */}
    <path d="M30 28 Q20 20 12 22" stroke="#60B8D0" strokeWidth="2" opacity="0.8" strokeLinecap="round"/>
    <path d="M30 28 Q40 20 48 22" stroke="#90C8D8" strokeWidth="2" opacity="0.7" strokeLinecap="round"/>
    <path d="M30 28 Q20 32 14 36" stroke="#60B8D0" strokeWidth="1.5" opacity="0.7" strokeLinecap="round"/>
    <path d="M30 28 Q40 32 46 36" stroke="#90C8D8" strokeWidth="1.5" opacity="0.65" strokeLinecap="round"/>
    <circle cx="30" cy="28" r="2.5" fill="#4080A0"/>
    {/* peach/pink body */}
    <path d="M8 80 Q6 58 20 46 Q36 35 60 39 Q78 43 80 57 Q82 70 66 76 Q44 86 8 80Z"
      fill="#E8A080" opacity="0.88"/>
    <Dots positions={[[20,68],[34,63],[48,67],[60,62]]}/>
    <circle cx="68" cy="49" r="4" fill="white" opacity="0.92"/>
    <circle cx="69" cy="49" r="2.4" fill="#1A0800"/>
    <circle cx="70" cy="48" r="0.8" fill="white"/>
    <path d="M63 42 Q61 34 62 27" stroke="#5A2808" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M70 42 Q72 34 70 27" stroke="#5A2808" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="62" cy="27" r="1.8" fill="#5A2808"/>
    <circle cx="70" cy="27" r="1.8" fill="#5A2808"/>
  </svg>;
}

// 4 — Purple/mauve slug with white daisies
export function Slug4({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 100 108" width={w} height={w * 1.08} fill="none">
    <path d="M38 55 Q36 38 38 20" stroke="#7A9A60" strokeWidth="1.8" strokeLinecap="round"/>
    {/* white daisies */}
    {[[-8,0],[8,0],[0,-8],[0,8],[-6,-6],[6,-6],[-6,6],[6,6]].map(([dx,dy],i) => (
      <ellipse key={i} cx={38+dx} cy={14+dy} rx="3.5" ry="2" fill="white" opacity="0.88"
        transform={`rotate(${i*45},${38+dx},${14+dy})`}/>
    ))}
    <circle cx="38" cy="14" r="3.5" fill="#F0C840" opacity="0.9"/>
    {/* mauve body — wide and flat */}
    <path d="M4 76 Q2 56 14 45 Q28 36 52 40 Q70 43 72 56 Q74 68 60 74 Q38 82 4 76Z"
      fill="#C090B8" opacity="0.88"/>
    <Dots positions={[[16,64],[28,60],[42,64],[54,60]]}/>
    <circle cx="59" cy="47" r="4" fill="white" opacity="0.92"/>
    <circle cx="60" cy="47" r="2.4" fill="#200018"/>
    <circle cx="61" cy="46" r="0.8" fill="white"/>
    <path d="M55 41 Q53 33 54 26" stroke="#401028" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M62 41 Q64 33 62 26" stroke="#401028" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="54" cy="26" r="1.8" fill="#401028"/>
    <circle cx="62" cy="26" r="1.8" fill="#401028"/>
  </svg>;
}

// 5 — Peach slug with pink lily
export function Slug5({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 100 100" width={w} height={w} fill="none">
    <path d="M44 50 Q42 34 44 18" stroke="#8AAA60" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M44 30 Q52 22 56 14" stroke="#8AAA60" strokeWidth="1.3" strokeLinecap="round"/>
    {/* lily */}
    {[0,60,120,180,240,300].map((a,i) => (
      <path key={i}
        d={`M44,12 L${44+Math.cos(a*Math.PI/180)*14} ${12+Math.sin(a*Math.PI/180)*14}`}
        stroke="#E860A0" strokeWidth="2.5" opacity="0.78" strokeLinecap="round"/>
    ))}
    <circle cx="44" cy="12" r="4" fill="#FF90C0" opacity="0.8"/>
    {/* peach/beige body */}
    <path d="M6 72 Q4 52 18 41 Q34 31 58 35 Q74 39 76 52 Q78 64 64 70 Q42 78 6 72Z"
      fill="#E8C090" opacity="0.88"/>
    <Dots positions={[[18,60],[32,56],[46,60],[58,56]]}/>
    <circle cx="63" cy="44" r="4" fill="white" opacity="0.92"/>
    <circle cx="64" cy="44" r="2.4" fill="#180800"/>
    <circle cx="65" cy="43" r="0.8" fill="white"/>
    <path d="M59 38 Q57 30 58 23" stroke="#381808" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M66 38 Q68 30 66 23" stroke="#381808" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="58" cy="23" r="1.8" fill="#381808"/>
    <circle cx="66" cy="23" r="1.8" fill="#381808"/>
  </svg>;
}

// 6 — Beige slug with red daisy
export function Slug6({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 110 108" width={w} height={w * 0.98} fill="none">
    <path d="M32 55 Q30 38 32 20" stroke="#6A9050" strokeWidth="1.8" strokeLinecap="round"/>
    {/* red daisy */}
    {[0,40,80,120,160,200,240,280,320].map((a,i) => (
      <ellipse key={i}
        cx={32 + Math.cos(a*Math.PI/180)*10} cy={14 + Math.sin(a*Math.PI/180)*10}
        rx="4" ry="2.2" fill="#D83020" opacity="0.84"
        transform={`rotate(${a},${32+Math.cos(a*Math.PI/180)*10},${14+Math.sin(a*Math.PI/180)*10})`}/>
    ))}
    <circle cx="32" cy="14" r="4.5" fill="#1A0808" opacity="0.85"/>
    {/* beige/sandy body */}
    <path d="M8 76 Q6 56 18 45 Q32 35 56 39 Q74 43 76 56 Q78 68 64 74 Q42 82 8 76Z"
      fill="#C8A870" opacity="0.88"/>
    <Dots positions={[[20,64],[34,59],[48,63],[60,59]]}/>
    <circle cx="63" cy="48" r="4" fill="white" opacity="0.92"/>
    <circle cx="64" cy="48" r="2.4" fill="#180800"/>
    <circle cx="65" cy="47" r="0.8" fill="white"/>
    <path d="M59 41 Q57 33 58 26" stroke="#381808" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M66 41 Q68 33 66 26" stroke="#381808" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="58" cy="26" r="1.8" fill="#381808"/>
    <circle cx="66" cy="26" r="1.8" fill="#381808"/>
  </svg>;
}

// 7 — Olive slug with blue rose
export function Slug7({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 100 108" width={w} height={w * 1.08} fill="none">
    <path d="M40 54 Q38 37 40 20" stroke="#708A40" strokeWidth="1.8" strokeLinecap="round"/>
    {/* blue rose */}
    {[0,72,144,216,288].map((a,i) => (
      <path key={i} d={`M40,14 Q${40+Math.cos((a+36)*Math.PI/180)*11} ${14+Math.sin((a+36)*Math.PI/180)*11} ${40+Math.cos(a*Math.PI/180)*9} ${14+Math.sin(a*Math.PI/180)*9}Z`}
        fill="#4878D0" opacity="0.8"/>
    ))}
    <circle cx="40" cy="14" r="4" fill="#7AB0E8" opacity="0.8"/>
    <circle cx="40" cy="14" r="2" fill="#2858B0" opacity="0.8"/>
    {/* olive/khaki body */}
    <path d="M6 76 Q4 55 18 44 Q32 34 56 38 Q74 42 76 55 Q78 67 63 73 Q41 82 6 76Z"
      fill="#8A8A40" opacity="0.88"/>
    <Dots positions={[[18,63],[30,59],[44,63],[56,59]]}/>
    <circle cx="62" cy="47" r="4" fill="white" opacity="0.92"/>
    <circle cx="63" cy="47" r="2.4" fill="#100800"/>
    <circle cx="64" cy="46" r="0.8" fill="white"/>
    <path d="M58 40 Q56 32 57 25" stroke="#302008" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M65 40 Q67 32 65 25" stroke="#302008" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="57" cy="25" r="1.8" fill="#302008"/>
    <circle cx="65" cy="25" r="1.8" fill="#302008"/>
  </svg>;
}

// 8 — Gold/yellow slug with pink chrysanthemum
export function Slug8({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 115 108" width={w} height={w * 0.94} fill="none">
    <path d="M55 54 Q53 37 55 18" stroke="#789A50" strokeWidth="1.8" strokeLinecap="round"/>
    {/* chrysanthemum — many thin petals */}
    {[0,22,44,66,88,110,132,154,176,198,220,242,264,286,308,330].map((a,i) => (
      <path key={i}
        d={`M55,14 Q${55+Math.cos((a+11)*Math.PI/180)*13} ${14+Math.sin((a+11)*Math.PI/180)*13} ${55+Math.cos(a*Math.PI/180)*11} ${14+Math.sin(a*Math.PI/180)*11}Z`}
        fill="#FF8090" opacity="0.78"/>
    ))}
    <circle cx="55" cy="14" r="4.5" fill="#FF6070" opacity="0.85"/>
    {/* gold body — wide slug */}
    <path d="M6 72 Q4 50 18 40 Q34 28 65 32 Q86 36 88 52 Q90 66 72 72 Q48 80 6 72Z"
      fill="#C8A820" opacity="0.88"/>
    <Dots positions={[[20,60],[36,54],[52,58],[66,54]]}/>
    <circle cx="75" cy="43" r="4.2" fill="white" opacity="0.92"/>
    <circle cx="76" cy="43" r="2.5" fill="#181000"/>
    <circle cx="77" cy="42" r="0.8" fill="white"/>
    <path d="M70 36 Q68 28 69 21" stroke="#382800" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M78 36 Q80 28 78 21" stroke="#382800" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="69" cy="21" r="1.8" fill="#382800"/>
    <circle cx="78" cy="21" r="1.8" fill="#382800"/>
  </svg>;
}

// 9 — Orange gradient slug with purple crocus
export function Slug9({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 120 100" width={w} height={w * 0.83} fill="none">
    {/* crocus — multiple small bells */}
    {[-14,0,14].map((dx,i) => (
      <g key={i} transform={`translate(${40+dx},${i===1?12:18})`}>
        <path d="M0 0 Q-5 8 -4 16 Q0 22 4 16 Q5 8 0 0Z" fill={i===1?"#9060D0":"#B080E0"} opacity="0.85"/>
        <path d="M-2 0 Q-4 6 -3 12" stroke="#fff" strokeWidth="0.8" opacity="0.4" fill="none"/>
      </g>
    ))}
    <path d="M40 38 Q38 26 40 14" stroke="#6A9050" strokeWidth="1.8" strokeLinecap="round"/>
    <path d="M40 28 Q30 22 26 16" stroke="#6A9050" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M40 28 Q50 22 54 16" stroke="#6A9050" strokeWidth="1.3" strokeLinecap="round"/>
    {/* orange gradient body — humped */}
    <path d="M4 74 Q2 50 16 38 Q30 26 56 30 Q76 34 80 50 Q84 66 66 72 Q42 80 4 74Z"
      fill="#E88020" opacity="0.88"/>
    <Dots positions={[[18,62],[32,56],[48,62],[62,56]]}/>
    <circle cx="67" cy="42" r="4" fill="white" opacity="0.92"/>
    <circle cx="68" cy="42" r="2.4" fill="#181000"/>
    <circle cx="69" cy="41" r="0.8" fill="white"/>
    <path d="M63 35 Q61 27 62 20" stroke="#381000" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M70 35 Q72 27 70 20" stroke="#381000" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="62" cy="20" r="1.8" fill="#381000"/>
    <circle cx="70" cy="20" r="1.8" fill="#381000"/>
  </svg>;
}

// 10 — Bright red slug (abstract/creature with small flower)
export function Slug10({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 100 100" width={w} height={w} fill="none">
    <path d="M38 46 Q36 30 38 16" stroke="#8AAA40" strokeWidth="1.8" strokeLinecap="round"/>
    {/* small magenta flower */}
    {[0,72,144,216,288].map((a,i) => (
      <circle key={i}
        cx={38+Math.cos(a*Math.PI/180)*8} cy={12+Math.sin(a*Math.PI/180)*8}
        r="4" fill="#E030A0" opacity="0.82"/>
    ))}
    <circle cx="38" cy="12" r="3.5" fill="#FF70C0" opacity="0.8"/>
    {/* vivid red angular body */}
    <path d="M8 70 Q6 48 22 36 Q38 24 60 28 Q76 32 76 48 Q76 62 62 68 Q40 76 8 70Z"
      fill="#D83020" opacity="0.9"/>
    <Dots positions={[[22,58],[36,52],[50,56],[62,52]]}/>
    <circle cx="63" cy="40" r="4" fill="white" opacity="0.92"/>
    <circle cx="64" cy="40" r="2.4" fill="#200000"/>
    <circle cx="65" cy="39" r="0.8" fill="white"/>
    <path d="M59 33 Q57 25 58 18" stroke="#400000" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M66 33 Q68 25 66 18" stroke="#400000" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="58" cy="18" r="1.8" fill="#400000"/>
    <circle cx="66" cy="18" r="1.8" fill="#400000"/>
  </svg>;
}

// 11 — Peach slug holding big sunflower
export function Slug11({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 115 105" width={w} height={w * 0.91} fill="none">
    {/* big sunflower — offset beside body */}
    <path d="M72 22 Q72 10 72 4" stroke="#8AAA40" strokeWidth="1.8" strokeLinecap="round"/>
    {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i) => (
      <ellipse key={i}
        cx={72+Math.cos(a*Math.PI/180)*16} cy={22+Math.sin(a*Math.PI/180)*16}
        rx="6.5" ry="3" fill="#F0B820" opacity="0.85"
        transform={`rotate(${a},${72+Math.cos(a*Math.PI/180)*16},${22+Math.sin(a*Math.PI/180)*16})`}/>
    ))}
    {/* leaf */}
    <path d="M72 14 Q58 8 54 2" stroke="#8AAA40" strokeWidth="2.5" strokeLinecap="round"/>
    <circle cx="72" cy="22" r="9.5" fill="#8B5E20"/>
    <circle cx="72" cy="22" r="6" fill="#6B3E10" opacity="0.7"/>
    {/* peach body holding the flower */}
    <path d="M6 74 Q4 52 18 41 Q32 30 56 34 Q74 38 78 54 Q82 70 64 76 Q40 84 6 74Z"
      fill="#E8B090" opacity="0.88"/>
    {/* arm reaching to flower */}
    <path d="M62 44 Q68 34 72 30" stroke="#C89060" strokeWidth="2.5" strokeLinecap="round"/>
    <Dots positions={[[20,62],[34,57],[48,61]]}/>
    <circle cx="65" cy="45" r="4" fill="white" opacity="0.92"/>
    <circle cx="66" cy="45" r="2.4" fill="#180800"/>
    <circle cx="67" cy="44" r="0.8" fill="white"/>
    <path d="M60 38 Q58 30 59 23" stroke="#381008" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M67 38 Q69 30 67 23" stroke="#381008" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="59" cy="23" r="1.8" fill="#381008"/>
    <circle cx="67" cy="23" r="1.8" fill="#381008"/>
  </svg>;
}

// 12 — Purple snail (the snail from bottom-left)
export function Slug12({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 110 90" width={w} height={w * 0.82} fill="none">
    {/* dandelion clock */}
    {[0,24,48,72,96,120,144,168,192,216,240,264,288,312,336].map((a,i) => (
      <g key={i} transform={`translate(25,22) rotate(${a})`}>
        <line x1="0" y1="0" x2="0" y2="-14" stroke="#C8A820" strokeWidth="0.7" opacity="0.7"/>
        <circle cx="0" cy="-14" r="1.2" fill="#F0C840" opacity="0.8"/>
      </g>
    ))}
    {/* sun center */}
    {[0,60,120,180,240,300].map((a,i) => (
      <path key={i} d={`M25,22 L${25+Math.cos(a*Math.PI/180)*8} ${22+Math.sin(a*Math.PI/180)*8}`}
        stroke="#E8B020" strokeWidth="1.2" opacity="0.8"/>
    ))}
    <circle cx="25" cy="22" r="4" fill="#F0C040" opacity="0.85"/>
    {/* snail shell */}
    <circle cx="72" cy="42" r="28" fill="#A060C0" opacity="0.78"/>
    <path d="M72 42 Q88 30 88 42 Q88 56 72 60 Q56 56 56 42 Q56 30 72 24 Q90 18 95 38"
      stroke="white" strokeWidth="2.5" opacity="0.2" fill="none" strokeLinecap="round"/>
    <circle cx="72" cy="42" r="9" fill="#A060C0" opacity="0.5"/>
    {/* body */}
    <path d="M72 62 Q52 66 32 62 Q18 56 16 48 Q14 40 24 36 Q36 30 50 36 Q64 42 72 62Z"
      fill="#B870D0" opacity="0.82"/>
    <Dots positions={[[30,52],[44,48],[58,52]]}/>
    {/* head */}
    <ellipse cx="20" cy="46" rx="8" ry="7" fill="#B870D0" opacity="0.9"/>
    <circle cx="17" cy="42" r="2.5" fill="white" opacity="0.92"/>
    <circle cx="17.5" cy="42" r="1.4" fill="#1A0020"/>
    <circle cx="23" cy="41" r="2.5" fill="white" opacity="0.92"/>
    <circle cx="23.5" cy="41" r="1.4" fill="#1A0020"/>
    <path d="M17 40 Q15 32 16 26" stroke="#8050A0" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="16" cy="26" r="2" fill="#8050A0"/>
    <path d="M23 40 Q24 32 23 26" stroke="#8050A0" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="23" cy="26" r="2" fill="#8050A0"/>
  </svg>;
}

// 13 — Orange slug with bell flowers
export function Slug13({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 110 108" width={w} height={w * 0.98} fill="none">
    <path d="M40 58 Q38 42 40 24" stroke="#78A848" strokeWidth="1.8" strokeLinecap="round"/>
    {/* leaf */}
    <path d="M40 40 Q30 30 28 22" stroke="#78A848" strokeWidth="2.5" strokeLinecap="round"/>
    {/* bell flowers hanging */}
    {[[-10,4],[0,0],[10,4]].map(([dx,dy],i) => (
      <g key={i} transform={`translate(${40+dx},${20+dy})`}>
        <path d="M0 0 Q-6 8 -5 18 Q0 24 5 18 Q6 8 0 0Z" fill="white" opacity="0.88"/>
        <path d="M-3 0 Q-4 8 -3 14" stroke="#A0C0A0" strokeWidth="0.8" opacity="0.5" fill="none"/>
        <circle cx="0" cy="18" r="1.5" fill="#C0D8C0" opacity="0.8"/>
      </g>
    ))}
    {/* curved stem for bells */}
    <path d="M40 24 Q38 16 30 12 Q40 8 50 12 Q58 16 40 24" stroke="#78A848" strokeWidth="1.5" fill="none"/>
    {/* warm orange body */}
    <path d="M6 80 Q4 58 18 46 Q34 35 60 39 Q80 43 82 58 Q84 72 66 78 Q44 88 6 80Z"
      fill="#E89040" opacity="0.88"/>
    <Dots positions={[[20,68],[34,62],[50,66],[64,62]]}/>
    <circle cx="69" cy="50" r="4" fill="white" opacity="0.92"/>
    <circle cx="70" cy="50" r="2.4" fill="#181000"/>
    <circle cx="71" cy="49" r="0.8" fill="white"/>
    <path d="M65 43 Q63 35 64 28" stroke="#381000" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M72 43 Q74 35 72 28" stroke="#381000" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="64" cy="28" r="1.8" fill="#381000"/>
    <circle cx="72" cy="28" r="1.8" fill="#381000"/>
  </svg>;
}

// 14 — Black spotted slug with pink berries/plant
export function Slug14({ w = 110 }: { w?: number }) {
  return <svg viewBox="0 0 110 108" width={w} height={w * 0.98} fill="none">
    <path d="M44 56 Q42 40 44 22" stroke="#708A48" strokeWidth="1.8" strokeLinecap="round"/>
    {/* pink berry cluster */}
    {[[-8,0],[0,-10],[8,0],[0,6],[-10,8],[10,8],[-6,-8],[6,-8]].map(([dx,dy],i) => (
      <circle key={i} cx={44+dx} cy={16+dy} r={2.5+i%2*1} fill="#E040A0" opacity={0.6+i%3*0.1}/>
    ))}
    {/* gold/orange side plant */}
    <path d="M58 44 Q64 30 62 18" stroke="#C89040" strokeWidth="1.5" strokeLinecap="round"/>
    {[-6,0,6].map((dx,i) => (
      <circle key={i} cx={62+dx} cy={20+i*4} r="2.5" fill="#F0B030" opacity="0.8"/>
    ))}
    {/* dark spotted body */}
    <path d="M6 78 Q4 56 18 44 Q32 33 58 37 Q78 41 80 56 Q82 70 66 76 Q44 85 6 78Z"
      fill="#282818" opacity="0.9"/>
    {/* spots */}
    {[[22,62],[36,56],[50,60],[62,55]].map(([cx,cy],i) => (
      <circle key={i} cx={cx} cy={cy} r="3.5" fill="#484828" opacity="0.6"/>
    ))}
    <Dots positions={[[20,67],[32,63],[48,67],[60,63]]}/>
    <circle cx="67" cy="48" r="4" fill="white" opacity="0.92"/>
    <circle cx="68" cy="48" r="2.4" fill="#0A0800"/>
    <circle cx="69" cy="47" r="0.8" fill="white"/>
    <path d="M63 41 Q61 33 62 26" stroke="#181008" strokeWidth="1.3" strokeLinecap="round"/>
    <path d="M70 41 Q72 33 70 26" stroke="#181008" strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="62" cy="26" r="1.8" fill="#181008"/>
    <circle cx="70" cy="26" r="1.8" fill="#181008"/>
  </svg>;
}

// ── Snail shape (recolourable) ────────────────────────────────

function Snail({ w = 110, shell = "#A060C0", body = "#B870D0", dark = "#8050A0", flower = "#F0C040" }:
  { w?: number; shell?: string; body?: string; dark?: string; flower?: string }) {
  return <svg viewBox="0 0 110 90" width={w} height={w * 0.82} fill="none">
    {/* little flower */}
    {[0,60,120,180,240,300].map((a,i) => (
      <ellipse key={i}
        cx={24+Math.cos(a*Math.PI/180)*7} cy={18+Math.sin(a*Math.PI/180)*7}
        rx="3.6" ry="2" fill={flower} opacity="0.85"
        transform={`rotate(${a},${24+Math.cos(a*Math.PI/180)*7},${18+Math.sin(a*Math.PI/180)*7})`}/>
    ))}
    <circle cx="24" cy="18" r="3" fill="#fff" opacity="0.7"/>
    {/* shell */}
    <circle cx="72" cy="42" r="28" fill={shell} opacity="0.8"/>
    <path d="M72 42 Q88 30 88 42 Q88 56 72 60 Q56 56 56 42 Q56 30 72 24 Q90 18 95 38"
      stroke="white" strokeWidth="2.5" opacity="0.22" fill="none" strokeLinecap="round"/>
    <circle cx="72" cy="42" r="9" fill={shell} opacity="0.5"/>
    {/* body */}
    <path d="M72 62 Q52 66 32 62 Q18 56 16 48 Q14 40 24 36 Q36 30 50 36 Q64 42 72 62Z"
      fill={body} opacity="0.85"/>
    <Dots positions={[[30,52],[44,48],[58,52]]}/>
    {/* head */}
    <ellipse cx="20" cy="46" rx="8" ry="7" fill={body} opacity="0.9"/>
    <circle cx="17" cy="44" r="2.4" fill="white" opacity="0.92"/>
    <circle cx="17.5" cy="44" r="1.4" fill="#111"/>
    <circle cx="23" cy="43" r="2.4" fill="white" opacity="0.92"/>
    <circle cx="23.5" cy="43" r="1.4" fill="#111"/>
    <path d="M17 41 Q15 33 16 27" stroke={dark} strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="16" cy="27" r="2" fill={dark}/>
    <path d="M23 41 Q24 33 23 27" stroke={dark} strokeWidth="1.3" strokeLinecap="round"/>
    <circle cx="23" cy="27" r="2" fill={dark}/>
  </svg>;
}

function SnailPurple({ w }: { w?: number }) { return <Snail w={w} shell="#A060C0" body="#B870D0" dark="#8050A0" flower="#F0C040" />; }
function SnailTeal({ w }: { w?: number })   { return <Snail w={w} shell="#3CA6A6" body="#5BC4C4" dark="#2A8080" flower="#FF9DB0" />; }
function SnailCoral({ w }: { w?: number })  { return <Snail w={w} shell="#E8703C" body="#F2945C" dark="#B0501C" flower="#FFE08A" />; }
function SnailGold({ w }: { w?: number })   { return <Snail w={w} shell="#D8A820" body="#ECC64C" dark="#A07A10" flower="#E86A90" />; }

// ── Seashell creature (recolourable) ──────────────────────────

function Shell({ w = 110, c = "#F0A0C0", dark = "#C05080", flower = "#F0C840" }:
  { w?: number; c?: string; dark?: string; flower?: string }) {
  return <svg viewBox="0 0 100 100" width={w} height={w} fill="none">
    {/* tiny flower on top */}
    {[0,72,144,216,288].map((a,i) => (
      <circle key={i} cx={50+Math.cos(a*Math.PI/180)*6} cy={15+Math.sin(a*Math.PI/180)*6} r="3.4" fill={flower} opacity="0.85"/>
    ))}
    <circle cx="50" cy="15" r="2.4" fill="#fff" opacity="0.7"/>
    <path d="M50 21 Q49 25 50 27" stroke="#6A9050" strokeWidth="1.4" strokeLinecap="round"/>
    {/* scallop shell */}
    <path d="M50 82 Q12 70 14 42 Q16 26 50 28 Q84 26 86 42 Q88 70 50 82Z" fill={c} opacity="0.86"/>
    {/* ribs */}
    {[-32,-19,-6,6,19,32].map((a,i) => (
      <path key={i} d={`M50 80 L${50+Math.sin(a*Math.PI/180)*38} ${80-Math.cos(a*Math.PI/180)*50}`}
        stroke={dark} strokeWidth="1.1" opacity="0.32" strokeLinecap="round"/>
    ))}
    {/* hinge */}
    <path d="M40 81 Q50 88 60 81Z" fill={dark} opacity="0.55"/>
    <Dots positions={[[34,46],[50,42],[66,46]]}/>
    {/* cute face */}
    <circle cx="43" cy="54" r="3.4" fill="white" opacity="0.92"/>
    <circle cx="43.6" cy="54" r="2" fill="#222"/>
    <circle cx="57" cy="54" r="3.4" fill="white" opacity="0.92"/>
    <circle cx="57.6" cy="54" r="2" fill="#222"/>
    <path d="M46 62 Q50 66 54 62" stroke={dark} strokeWidth="1.5" fill="none" strokeLinecap="round"/>
  </svg>;
}

function ShellPink({ w }: { w?: number }) { return <Shell w={w} c="#F0A0C0" dark="#C05080" flower="#F0C840" />; }
function ShellGold({ w }: { w?: number }) { return <Shell w={w} c="#F0C860" dark="#C09020" flower="#E86A90" />; }
function ShellBlue({ w }: { w?: number }) { return <Shell w={w} c="#7EC8E3" dark="#3E88A8" flower="#FF9DB0" />; }

// ── Map from index to component (slugs, snails, shells interleaved) ──

const ALL_SLUGS = [
  Slug0, SnailPurple, ShellPink, Slug2, Slug4,
  SnailTeal, Slug6, ShellGold, Slug8, Slug9,
  SnailCoral, Slug11, ShellBlue, Slug13, Slug3,
  SnailGold, Slug7, Slug10, Slug1, Slug14,
];

export function SlugByIndex({ index, w = 110 }: { index: number; w?: number }) {
  const Comp = ALL_SLUGS[index % ALL_SLUGS.length];
  return <Comp w={w} />;
}
