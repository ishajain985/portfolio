"use client";

// Photo bubbles of Isha's life.
//  - mode "cross": float across the screen left to right, sparsely, like the fish (home)
//  - mode "rise":  rise up through the left & right margins and leave the top, evenly
//                  spaced so they never overlap (about)

const IMAGES = Array.from({ length: 14 }, (_, i) => `/bubbles/b${i + 1}.jpg`);
const COLORS = ["#FF6B9D", "#7EC8E3", "#FFB347", "#6ADBB4", "#B8A5D4", "#FF4444", "#9BE36D"];

function Bubble({ src, color, size, opacity, style, animation }: {
  src: string; color: string; size: number; opacity: number;
  style: React.CSSProperties; animation: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        border: `5px solid ${color}cc`,
        boxShadow: `0 0 34px ${color}40, inset 0 0 20px rgba(255,255,255,0.06)`,
        opacity,
        animation,
        willChange: "transform",
        ...style,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      <div style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        background: "radial-gradient(circle at 32% 25%, rgba(255,255,255,0.24) 0%, transparent 55%)",
      }} />
    </div>
  );
}

export default function FloatingPhotos({
  mode = "rise",
  zIndex = 1,
  opacity = 0.9,
}: { mode?: "cross" | "rise"; zIndex?: number; opacity?: number }) {
  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden ${mode === "rise" ? "rise-photos" : "cross-photos"}`} style={{ zIndex }} aria-hidden>
      {IMAGES.map((src, i) => {
        const color = COLORS[i % COLORS.length];

        if (mode === "cross") {
          // float left to right across the screen, sparse, varied heights
          const top = 4 + ((i * 37) % 82);
          const size = 92 + ((i * 29) % 64);          // ~92–156
          const dur = 36 + ((i * 7) % 24);            // 36–60s (sparse, slow)
          const delay = -((i * 4.6) % dur);
          return (
            <Bubble
              key={i}
              src={src}
              color={color}
              size={size}
              opacity={opacity}
              animation={`photoCross ${dur}s linear ${delay}s infinite`}
              style={{ top: `${top}%`, left: 0 }}
            />
          );
        }

        // rise: two evenly-spaced margin streams so bubbles never overlap
        const onLeft = i % 2 === 0;
        const colIndex = Math.floor(i / 2);          // position within its column
        const colCount = 7;                          // 7 per column (14 total)
        const DUR = 46;                              // shared duration → even spacing
        const delay = -((DUR * colIndex) / colCount);
        const margin = 5 + (colIndex % 3) * 2;       // 5–9% in from the edge
        const size = 96 + (colIndex % 3) * 16;       // 96 / 112 / 128 — under the spacing
        return (
          <Bubble
            key={i}
            src={src}
            color={color}
            size={size}
            opacity={opacity}
            animation={`photoRise ${DUR}s linear ${delay}s infinite`}
            // right column anchored from the right edge so it never clips
            style={onLeft ? { left: `${margin}%`, bottom: 0 } : { right: `${margin}%`, bottom: 0 }}
          />
        );
      })}
    </div>
  );
}
