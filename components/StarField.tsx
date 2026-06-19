"use client";

import { useMemo } from "react";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
}

export default function StarField({ count = 60 }: { count?: number }) {
  const stars = useMemo<Star[]>(() => {
    // deterministic pseudo-random using index as seed
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r = () => { const s2 = (seed * (i + 1) * 1103515245 + 12345) & 0x7fffffff; return s2 / 0x7fffffff; };
      return {
        id: i,
        x: ((i * 137.508) % 100),
        y: ((i * 97.381) % 100),
        size: 1 + ((i * 3) % 3),
        delay: (i * 0.37) % 5,
        duration: 2.5 + ((i * 0.7) % 3),
        opacity: 0.3 + ((i * 0.13) % 0.6),
      };
    });
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.size > 2 ? "#C9A84C" : "#2C2416",
            opacity: star.opacity,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
            boxShadow: star.size > 2 ? `0 0 ${star.size * 2}px #C9A84C60` : "none",
          }}
        />
      ))}
      {/* A few larger constellation-style dots */}
      {[
        { x: 8, y: 15 }, { x: 12, y: 18 }, { x: 10, y: 22 },
        { x: 85, y: 10 }, { x: 88, y: 14 }, { x: 83, y: 17 },
        { x: 92, y: 75 }, { x: 95, y: 79 }, { x: 90, y: 82 },
      ].map((pt, i) => (
        <div
          key={`const-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${pt.x}%`,
            top: `${pt.y}%`,
            width: "2px",
            height: "2px",
            backgroundColor: "#7BBFBC",
            opacity: 0.7,
            animation: `twinkle ${3 + i * 0.4}s ease-in-out ${i * 0.6}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
