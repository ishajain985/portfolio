// Cute hand-drawn SVG illustrations of Isha's favourite Flying Treehouse roles.
// Same whimsical, flat-with-thin-outline style as the slugs and jellyfish.

type CharProps = { w?: number };

export function SantaClaus({ w = 110 }: CharProps) {
  return (
    <svg viewBox="0 0 100 120" width={w} height={w * 1.2} style={{ display: "block", overflow: "visible" }}>
      <path d="M30 60 Q30 100 50 102 Q70 100 70 60 Q60 78 50 78 Q40 78 30 60Z" fill="#FFF7EE" stroke="#D8C9B0" strokeWidth="1.4" />
      <circle cx="50" cy="56" r="19" fill="#F2C9A0" />
      <path d="M28 50 Q30 17 62 20 Q81 22 77 46 Q60 38 48 40 Q38 41 28 50Z" fill="#D64541" />
      <ellipse cx="52" cy="48" rx="26" ry="6" fill="#FFF7EE" />
      <circle cx="79" cy="43" r="6.5" fill="#FFF7EE" />
      <circle cx="43" cy="56" r="2.4" fill="#3A2A1E" />
      <circle cx="57" cy="56" r="2.4" fill="#3A2A1E" />
      <circle cx="38" cy="64" r="3.4" fill="#F1A0A8" opacity="0.8" />
      <circle cx="62" cy="64" r="3.4" fill="#F1A0A8" opacity="0.8" />
      <circle cx="50" cy="62" r="3" fill="#EBB890" />
      <path d="M44 68 Q50 72 56 68 Q53 75 50 73 Q47 75 44 68Z" fill="#FFF7EE" />
    </svg>
  );
}

export function MonsterCookie({ w = 110 }: CharProps) {
  return (
    <svg viewBox="0 0 100 120" width={w} height={w * 1.2} style={{ display: "block", overflow: "visible" }}>
      <path d="M22 70 L9 63" stroke="#D9A35B" strokeWidth="5" strokeLinecap="round" />
      <path d="M78 70 L91 63" stroke="#D9A35B" strokeWidth="5" strokeLinecap="round" />
      <path d="M40 96 L38 112" stroke="#D9A35B" strokeWidth="5" strokeLinecap="round" />
      <path d="M60 96 L62 112" stroke="#D9A35B" strokeWidth="5" strokeLinecap="round" />
      <circle cx="50" cy="62" r="34" fill="#D9A35B" stroke="#B07C39" strokeWidth="1.5" />
      <circle cx="34" cy="48" r="3.5" fill="#6B3F1D" />
      <circle cx="66" cy="78" r="3.5" fill="#6B3F1D" />
      <circle cx="70" cy="50" r="3" fill="#6B3F1D" />
      <circle cx="38" cy="82" r="3" fill="#6B3F1D" />
      <circle cx="42" cy="55" r="8" fill="#FFF7EE" stroke="#B07C39" strokeWidth="1" />
      <circle cx="60" cy="55" r="8" fill="#FFF7EE" stroke="#B07C39" strokeWidth="1" />
      <circle cx="44" cy="56" r="3.4" fill="#2A1E03" />
      <circle cx="58" cy="56" r="3.4" fill="#2A1E03" />
      <path d="M38 68 Q50 86 62 68 Z" fill="#5A3217" />
      <path d="M46 73 l3 5 3 -5Z" fill="#FFF7EE" />
      <path d="M54 73 l2.4 4 2.4 -4Z" fill="#FFF7EE" />
    </svg>
  );
}

export function KingDinosaur({ w = 110 }: CharProps) {
  return (
    <svg viewBox="0 0 100 120" width={w} height={w * 1.2} style={{ display: "block", overflow: "visible" }}>
      <path d="M30 88 Q10 88 15 70 Q22 84 36 82Z" fill="#5FB37A" />
      <ellipse cx="50" cy="82" rx="27" ry="22" fill="#5FB37A" />
      <ellipse cx="50" cy="88" rx="14" ry="13" fill="#BFE6C6" />
      <rect x="40" y="98" width="8" height="15" rx="3.5" fill="#5FB37A" />
      <rect x="55" y="98" width="8" height="15" rx="3.5" fill="#5FB37A" />
      <path d="M63 78 q9 2 9 9" stroke="#4E9968" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M40 60 l4 8 4 -8Z" fill="#4E9968" />
      <path d="M50 56 l4 8 4 -8Z" fill="#4E9968" />
      <circle cx="58" cy="52" r="18" fill="#5FB37A" />
      <ellipse cx="73" cy="56" rx="10" ry="8" fill="#5FB37A" />
      <circle cx="58" cy="49" r="2.7" fill="#2E5D43" />
      <path d="M65 60 Q73 64 81 58" stroke="#2E5D43" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M46 36 L51 27 L55 33 L60 25 L64 33 L67 38 Z" fill="#F2C14E" stroke="#D9A53A" strokeWidth="1" />
      <circle cx="55" cy="32" r="1.7" fill="#E0556B" />
    </svg>
  );
}

export function Sock({ w = 110 }: CharProps) {
  return (
    <svg viewBox="0 0 100 120" width={w} height={w * 1.2} style={{ display: "block", overflow: "visible" }}>
      <path d="M40 18 L66 18 Q71 18 71 24 L71 66 Q71 78 82 82 L92 86 Q99 89 96 97 Q93 105 85 102 L58 92 Q43 86 43 68 L43 26 Q43 18 40 18Z"
        fill="#FDF6EC" stroke="#D8C9B0" strokeWidth="1.6" />
      <rect x="38" y="15" width="35" height="9" rx="4" fill="#6BB7D6" />
      <rect x="44" y="30" width="27" height="6" fill="#E98AAE" />
      <rect x="44" y="44" width="27" height="6" fill="#6BB7D6" />
      <circle cx="52" cy="60" r="2.3" fill="#3A2A1E" />
      <circle cx="63" cy="60" r="2.3" fill="#3A2A1E" />
      <path d="M53 66 Q58 69 62 66" stroke="#3A2A1E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <circle cx="48" cy="64" r="2.6" fill="#F1A0A8" opacity="0.8" />
      <circle cx="66" cy="64" r="2.6" fill="#F1A0A8" opacity="0.8" />
    </svg>
  );
}

export function DoraDolphin({ w = 110 }: CharProps) {
  return (
    <svg viewBox="0 0 100 120" width={w} height={w * 1.2} style={{ display: "block", overflow: "visible" }}>
      <path d="M18 72 Q6 62 6 55 Q15 63 21 65 Q15 78 9 82 Q15 76 18 72Z" fill="#4FA6C2" />
      <path d="M18 70 Q30 44 60 46 Q86 48 92 64 Q80 66 71 72 Q54 84 36 82 Q24 81 18 70Z" fill="#5BB8D4" />
      <path d="M88 62 Q97 60 97 66 Q92 68 87 67Z" fill="#5BB8D4" />
      <path d="M30 74 Q48 84 66 74 Q50 80 36 79 Q32 78 30 74Z" fill="#DFF2F7" />
      <path d="M50 47 Q54 31 65 44 Z" fill="#4FA6C2" />
      <circle cx="79" cy="60" r="2.6" fill="#22404A" />
      <path d="M83 66 Q89 68 93 64" stroke="#22404A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M58 40 l-9 -6 0 13 9 -7Z" fill="#F1A0C0" />
      <path d="M58 40 l9 -6 0 13 -9 -7Z" fill="#F1A0C0" />
      <circle cx="58" cy="40" r="3" fill="#E87FA8" />
    </svg>
  );
}

export const TREEHOUSE_CHARACTERS = [
  { Comp: SantaClaus,    label: "Santa Claus" },
  { Comp: MonsterCookie, label: "Monster Cookie" },
  { Comp: KingDinosaur,  label: "King Dinosaur" },
  { Comp: Sock,          label: "a sock" },
  { Comp: DoraDolphin,   label: "Dora the Dolphin" },
];
