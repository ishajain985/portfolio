"use client";

// Equirectangular projection helper
// x = (lon + 180) / 360 * W
// y = (90  - lat) / 180 * H

const W = 900;
const H = 440;

function px(lon: number, lat: number) {
  return { x: (lon + 180) / 360 * W, y: (90 - lat) / 180 * H };
}

const CITIES = [
  { name: "Singapore",     lon: 103.82, lat:  1.35, color: "#FF6B9D" },
  { name: "Jakarta",       lon: 106.85, lat: -6.21, color: "#FFB347" },
  { name: "Seoul",         lon: 126.98, lat: 37.57, color: "#7C4DFF" },
  { name: "London",        lon:  -0.13, lat: 51.51, color: "#00BCD4" },
  { name: "Sydney",        lon: 151.21, lat:-33.87, color: "#FF4444" },
  { name: "Delhi",         lon:  77.21, lat: 28.61, color: "#FFD700" },
  { name: "San Francisco", lon:-122.42, lat: 37.77, color: "#6ADBB4" },
];

// Journey in order of living
const JOURNEY = [3, 0, 1, 2, 4, 0, 5, 6]; // London, SG, Jakarta, Seoul, Sydney, SG, Delhi, SF

// Simple continent blobs as ellipses — illustrative, not geographic
const BLOBS = [
  // North America
  { cx: 165, cy: 185, rx: 110, ry: 130, fill: "#7BBFBC", rot: -10 },
  // South America
  { cx: 220, cy: 320, rx: 58, ry: 85, fill: "#D4956A", rot: 8 },
  // Europe
  { cx: 490, cy: 135, rx: 55, ry: 52, fill: "#B8A5D4", rot: -5 },
  // Africa
  { cx: 510, cy: 272, rx: 65, ry: 110, fill: "#E8A5A5", rot: 5 },
  // Asia (main)
  { cx: 690, cy: 160, rx: 155, ry: 115, fill: "#FFD700", rot: -8 },
  // India bump
  { cx: 648, cy: 250, rx: 32, ry: 45, fill: "#FFB347", rot: 5 },
  // Southeast Asia
  { cx: 758, cy: 260, rx: 28, ry: 38, fill: "#FFD700", rot: 12 },
  // Australia
  { cx: 812, cy: 336, rx: 68, ry: 55, fill: "#6ADBB4", rot: -5 },
  // Greenland
  { cx: 350, cy: 62, rx: 35, ry: 28, fill: "#7BBFBC", rot: 10 },
];

export default function WorldMap() {
  const cityPts = CITIES.map(c => px(c.lon, c.lat));

  const journeyD = JOURNEY.map((ci, i) => {
    const { x, y } = cityPts[ci];
    return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
  }).join(" ");

  return (
    <div style={{
      width: "100%",
      borderRadius: 18,
      overflow: "hidden",
      background: "rgba(100,180,255,0.05)",
      border: "1px solid rgba(234,242,255,0.1)",
      padding: "1.2rem 1rem 0.8rem",
    }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }}>

        {/* subtle grid */}
        {[-60,-30,0,30,60].map(lat => {
          const y = (90-lat)/180*H;
          return <line key={lat} x1="0" y1={y} x2={W} y2={y}
            stroke="rgba(234,242,255,0.06)" strokeWidth="0.5"/>;
        })}
        {[-120,-60,0,60,120].map(lon => {
          const x = (lon+180)/360*W;
          return <line key={lon} x1={x} y1="0" x2={x} y2={H}
            stroke="rgba(234,242,255,0.06)" strokeWidth="0.5"/>;
        })}

        {/* continent blobs */}
        {BLOBS.map((b, i) => (
          <ellipse key={i}
            cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry}
            fill={b.fill} opacity="0.18"
            transform={`rotate(${b.rot},${b.cx},${b.cy})`}/>
        ))}

        {/* journey path */}
        <path d={journeyD} fill="none"
          stroke="rgba(234,242,255,0.4)" strokeWidth="1.4"
          strokeDasharray="5 6" strokeLinecap="round"/>

        {/* city dots + labels */}
        {CITIES.map((city, i) => {
          const { x, y } = cityPts[i];
          const labelLeft = city.name === "London" || city.name === "San Francisco";
          const labelBelow = city.name === "Sydney" || city.name === "Jakarta";
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="11" fill={city.color} opacity="0.12"/>
              <circle cx={x} cy={y} r="5.5" fill={city.color} opacity="0.95"/>
              <circle cx={x} cy={y} r="2.5" fill="white" opacity="0.85"/>
              <text
                x={labelLeft ? x - 9 : x + 9}
                y={labelBelow ? y + 18 : y - 11}
                textAnchor={labelLeft ? "end" : "start"}
                fill="rgba(234,242,255,0.7)"
                fontSize="14"
                fontFamily="var(--font-caveat), cursive"
              >
                {city.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
