"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

// ═══════════════════════════════════════════════════════
//  WAVES  — horizontal animated SVG wave bands
// ═══════════════════════════════════════════════════════

function WaveBand({ top, color, speed, amplitude, opacity }: {
  top: string; color: string; speed: number; amplitude: number; opacity: number;
}) {
  const w = 2880;
  const h = amplitude * 2 + 8;
  const mid = h / 2;
  // Two full periods so we can loop seamlessly at -50%
  const d = `M0 ${mid} ` +
    Array.from({length: 16}, (_, i) =>
      `Q${(i+0.5)*(w/16)} ${mid - (i%2===0 ? amplitude : -amplitude)} ${(i+1)*(w/16)} ${mid}`
    ).join(" ") +
    ` L${w} ${h} L0 ${h}Z`;
  return (
    <div className="fixed left-0 w-full pointer-events-none overflow-hidden" style={{ top, zIndex:1, opacity }}>
      <div style={{ width:"200%", animation:`waveScroll ${speed}s linear infinite` }}>
        <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} preserveAspectRatio="none" style={{display:"block"}}>
          <path d={d} fill={color}/>
        </svg>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  BUBBLES
// ═══════════════════════════════════════════════════════

function Bubbles() {
  const specs = [
    {left:"8%",  size:6,  delay:0,   dur:8  },
    {left:"18%", size:10, delay:3,   dur:11 },
    {left:"32%", size:5,  delay:6,   dur:9  },
    {left:"47%", size:8,  delay:1,   dur:10 },
    {left:"61%", size:6,  delay:4.5, dur:8.5},
    {left:"74%", size:9,  delay:2,   dur:12 },
    {left:"86%", size:5,  delay:7,   dur:9  },
    {left:"92%", size:7,  delay:0.5, dur:11 },
  ];
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{zIndex:1}}>
      {specs.map((s,i)=>(
        <div key={i} className="absolute bottom-0 rounded-full"
          style={{
            left: s.left,
            width: s.size, height: s.size,
            border: "1.5px solid rgba(107,187,184,0.55)",
            background: "rgba(255,255,255,0.15)",
            animation: `bubbleRise ${s.dur}s ease-in ${s.delay}s infinite`,
          }}/>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  FISH  — vibrant species
// ═══════════════════════════════════════════════════════

function Clownfish({w=72}:{w?:number}) {
  return (
    <svg viewBox="0 0 88 60" width={w} height={w*0.68} fill="none">
      <path d="M14 30 Q2 16 0 6 Q14 20 14 30Z" fill="#FF6B35" opacity="0.9"/>
      <path d="M14 30 Q2 44 0 54 Q14 40 14 30Z" fill="#FF6B35" opacity="0.9"/>
      <ellipse cx="52" cy="30" rx="38" ry="22" fill="#FF6B35" opacity="0.92"/>
      {/* white stripes */}
      <path d="M22 10 Q24 30 22 50" stroke="#fff" strokeWidth="6" opacity="0.85" strokeLinecap="round"/>
      <path d="M42 8 Q44 30 42 52" stroke="#fff" strokeWidth="5" opacity="0.75" strokeLinecap="round"/>
      {/* black outlines on stripes */}
      <path d="M22 10 Q24 30 22 50" stroke="#222" strokeWidth="1" opacity="0.3" strokeLinecap="round" fill="none"/>
      <path d="M42 8 Q44 30 42 52" stroke="#222" strokeWidth="1" opacity="0.3" strokeLinecap="round" fill="none"/>
      <path d="M46 10 Q48 14 54 10" stroke="#FF6B35" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.9"/>
      <circle cx="75" cy="26" r="5.5" fill="#fff" opacity="0.95"/>
      <circle cx="76" cy="26" r="3" fill="#111"/>
      <circle cx="77" cy="25" r="1" fill="#fff"/>
    </svg>
  );
}

function BlueTang({w=80}:{w?:number}) {
  return (
    <svg viewBox="0 0 96 68" width={w} height={w*0.71} fill="none">
      <path d="M16 34 Q2 18 0 6 Q14 22 16 34Z" fill="#FFD700" opacity="0.9"/>
      <path d="M16 34 Q2 50 0 62 Q14 46 16 34Z" fill="#FFD700" opacity="0.9"/>
      <ellipse cx="56" cy="34" rx="40" ry="24" fill="#1A6BBF" opacity="0.92"/>
      {/* blue gradient feel */}
      <ellipse cx="56" cy="34" rx="30" ry="18" fill="#2288E8" opacity="0.4"/>
      {/* yellow tail accent */}
      <path d="M24 22 Q20 14 28 20" stroke="#FFD700" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M24 46 Q20 54 28 48" stroke="#FFD700" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M40 12 Q56 5 72 12" stroke="#1A6BBF" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8"/>
      <circle cx="82" cy="28" r="6" fill="#fff" opacity="0.95"/>
      <circle cx="83" cy="28" r="3.5" fill="#0A1A30"/>
      <circle cx="84.5" cy="27" r="1.2" fill="#fff"/>
    </svg>
  );
}

function Pufferfish({w=68}:{w?:number}) {
  return (
    <svg viewBox="0 0 80 70" width={w} height={w*0.88} fill="none">
      <path d="M12 35 Q2 22 0 12 Q12 26 12 35Z" fill="#8BC34A" opacity="0.88"/>
      <path d="M12 35 Q2 48 0 58 Q12 44 12 35Z" fill="#8BC34A" opacity="0.88"/>
      {/* chubby round body */}
      <ellipse cx="46" cy="35" rx="34" ry="30" fill="#C8E66A" opacity="0.9"/>
      <ellipse cx="46" cy="35" rx="34" ry="30" fill="none" stroke="#8BC34A" strokeWidth="1" opacity="0.4"/>
      {/* spots */}
      {[[36,28],[52,24],[42,40],[58,38],[32,42],[48,50],[62,26]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="3.5" fill="#6A9C20" opacity="0.5"/>
      ))}
      {/* small spines */}
      {[[30,14],[46,8],[62,14],[20,28],[68,28],[20,42],[68,42],[30,56],[46,62],[62,56]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="1.5" fill="#6A9C20" opacity="0.7"/>
      ))}
      <path d="M36 10 Q46 4 56 10" stroke="#8BC34A" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <circle cx="68" cy="28" r="5.5" fill="#fff" opacity="0.95"/>
      <circle cx="69" cy="28" r="3" fill="#0A1A00"/>
      <circle cx="70" cy="27" r="1" fill="#fff"/>
    </svg>
  );
}

function Parrotfish({w=100}:{w?:number}) {
  return (
    <svg viewBox="0 0 118 72" width={w} height={w*0.61} fill="none">
      <path d="M18 36 Q4 20 2 8 Q18 24 18 36Z" fill="#00BCD4" opacity="0.88"/>
      <path d="M18 36 Q4 52 2 64 Q18 48 18 36Z" fill="#00BCD4" opacity="0.88"/>
      <ellipse cx="66" cy="36" rx="48" ry="24" fill="#00BCD4" opacity="0.88"/>
      {/* rainbow patches */}
      <ellipse cx="55" cy="30" rx="18" ry="10" fill="#7C4DFF" opacity="0.45"/>
      <ellipse cx="72" cy="38" rx="14" ry="8" fill="#FF4081" opacity="0.4"/>
      <ellipse cx="85" cy="28" rx="12" ry="7" fill="#FF6D00" opacity="0.4"/>
      {/* beak */}
      <path d="M102 32 L110 36 L102 40Z" fill="#FF6D00" opacity="0.85"/>
      <path d="M50 12 Q66 5 82 12" stroke="#00ACC1" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <circle cx="96" cy="30" r="6" fill="#fff" opacity="0.95"/>
      <circle cx="97" cy="30" r="3.5" fill="#001C20"/>
      <circle cx="98.5" cy="29" r="1.2" fill="#fff"/>
    </svg>
  );
}

function AngelFish({w=72}:{w?:number}) {
  return (
    <svg viewBox="0 0 70 90" width={w} height={w*1.29} fill="none">
      {/* tail */}
      <path d="M35 72 Q15 82 8 88 Q28 78 35 72Z" fill="#FFD700" opacity="0.85"/>
      <path d="M35 72 Q55 82 62 88 Q42 78 35 72Z" fill="#FFD700" opacity="0.85"/>
      {/* tall diamond body */}
      <path d="M35 8 Q58 28 62 48 Q55 64 35 72 Q15 64 8 48 Q12 28 35 8Z" fill="#FFD700" opacity="0.88"/>
      {/* black stripes */}
      <path d="M35 8 Q36 38 35 72" stroke="#1A1A00" strokeWidth="5" opacity="0.6" strokeLinecap="round"/>
      <path d="M22 14 Q28 42 28 66" stroke="#1A1A00" strokeWidth="3.5" opacity="0.45" strokeLinecap="round"/>
      <path d="M48 14 Q42 42 42 66" stroke="#1A1A00" strokeWidth="3.5" opacity="0.45" strokeLinecap="round"/>
      {/* dorsal fin */}
      <path d="M25 10 Q35 0 45 10" stroke="#FFD700" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <circle cx="50" cy="28" r="5.5" fill="#fff" opacity="0.95"/>
      <circle cx="51" cy="28" r="3" fill="#111"/>
      <circle cx="52" cy="27" r="1" fill="#fff"/>
    </svg>
  );
}

function Lionfish({w=90}:{w?:number}) {
  return (
    <svg viewBox="0 0 108 80" width={w} height={w*0.74} fill="none">
      <path d="M16 40 Q4 24 2 10 Q16 26 16 40Z" fill="#FF4444" opacity="0.85"/>
      <path d="M16 40 Q4 56 2 70 Q16 54 16 40Z" fill="#FF4444" opacity="0.85"/>
      <ellipse cx="60" cy="40" rx="44" ry="26" fill="#FF4444" opacity="0.88"/>
      {/* white bands */}
      {[28,44,60,76].map((x,i)=>(
        <path key={i} d={`M${x} 16 Q${x+2} 40 ${x} 64`} stroke="#fff" strokeWidth="4" opacity="0.7" strokeLinecap="round"/>
      ))}
      {/* spiky dorsal fins */}
      {[30,38,46,54,62,70,78].map((x,i)=>(
        <path key={i} d={`M${x} 14 Q${x+2} 4 ${x+4} 14`} stroke="#FF4444" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      ))}
      {/* pectoral fins */}
      <path d="M28 38 Q14 28 10 18 Q22 32 28 38Z" fill="#FF4444" opacity="0.6"/>
      <path d="M28 42 Q14 52 10 62 Q22 48 28 42Z" fill="#FF4444" opacity="0.6"/>
      <circle cx="88" cy="32" r="6" fill="#fff" opacity="0.95"/>
      <circle cx="89" cy="32" r="3.5" fill="#200000"/>
      <circle cx="90.5" cy="31" r="1.2" fill="#fff"/>
    </svg>
  );
}

function TropicalYellow({w=62}:{w?:number}) {
  return (
    <svg viewBox="0 0 74 58" width={w} height={w*0.78} fill="none">
      <path d="M12 29 Q2 16 0 6 Q12 20 12 29Z" fill="#FF8F00" opacity="0.88"/>
      <path d="M12 29 Q2 42 0 52 Q12 38 12 29Z" fill="#FF8F00" opacity="0.88"/>
      <ellipse cx="43" cy="29" rx="31" ry="21" fill="#FFD600" opacity="0.92"/>
      {/* black spot near tail */}
      <circle cx="22" cy="29" r="8" fill="#1A1A00" opacity="0.7"/>
      <circle cx="22" cy="29" r="5" fill="#FFD600" opacity="0.6"/>
      <path d="M32 9 Q43 3 54 9" stroke="#FF8F00" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <circle cx="62" cy="24" r="5" fill="#fff" opacity="0.95"/>
      <circle cx="63" cy="24" r="3" fill="#0A0800"/>
      <circle cx="64" cy="23" r="1" fill="#fff"/>
    </svg>
  );
}

// ── Small baitfish for school ──
function Baitfish({w=36, c="#7EC8E3"}:{w?:number;c?:string}) {
  return (
    <svg viewBox="0 0 44 26" width={w} height={w*0.59} fill="none">
      <path d="M6 13 Q0 7 0 2 Q6 9 6 13Z" fill={c} opacity="0.8"/>
      <path d="M6 13 Q0 19 0 24 Q6 17 6 13Z" fill={c} opacity="0.8"/>
      <ellipse cx="24" cy="13" rx="18" ry="9" fill={c} opacity="0.85"/>
      <ellipse cx="24" cy="13" rx="18" ry="9" fill="none" stroke="#fff" strokeWidth="0.5" opacity="0.3"/>
      <circle cx="36" cy="10" r="3" fill="#fff" opacity="0.9"/>
      <circle cx="36.5" cy="10" r="1.5" fill="#1A2A3A"/>
    </svg>
  );
}

function SchoolOfFish({ c="#7EC8E3", flipX=false }: { c?:string; flipX?:boolean }) {
  // V-formation shoal
  const fish = [
    {x:0,   y:0,   s:1.0 },
    {x:52,  y:-16, s:0.88},
    {x:52,  y:16,  s:0.88},
    {x:98,  y:-28, s:0.78},
    {x:98,  y:0,   s:0.82},
    {x:98,  y:28,  s:0.78},
    {x:144, y:-14, s:0.75},
    {x:144, y:14,  s:0.75},
  ];
  return (
    <div style={{ position:"relative", width:190, height:80, transform: flipX?"scaleX(-1)":undefined }}>
      {fish.map((f,i)=>(
        <div key={i} style={{ position:"absolute", left:f.x, top:40+f.y, transform:`scale(${f.s})`, transformOrigin:"left center" }}>
          <Baitfish c={c} w={36}/>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
//  WANDERER ENGINE
// ═══════════════════════════════════════════════════════

interface WanderCfg {
  id: string; node: React.ReactNode;
  path: [number,number][]; duration: number; delay: number;
  opacity?: number; flipX?: boolean;
}

function Wanderer({ cfg, idx, total }:{cfg:WanderCfg; idx:number; total:number}) {
  // null until we know the real viewport — so we never render at a default
  // width and then jump (which would restart every fish at its start edge).
  const [wh,setWh] = useState<[number,number]|null>(null);
  useEffect(()=>{
    // Only react to WIDTH changes. On mobile, scrolling shows/hides the URL bar
    // which fires resize with a new height — rebuilding the keyframes would
    // restart every fish at its start position (pinned to the left edge).
    // fall back to sane defaults if the browser reports 0 during a reload race,
    // otherwise every fish would land at x=0 and freeze on the left edge.
    const read=():[number,number]=>[window.innerWidth||1440, window.innerHeight||900];
    let prevW = window.innerWidth;
    setWh(read());
    const onResize=()=>{
      if(window.innerWidth!==prevW){
        prevW=window.innerWidth;
        setWh(read());
      }
    };
    window.addEventListener("resize",onResize);
    return ()=>window.removeEventListener("resize",onResize);
  },[]);
  if(!wh) return null;
  const [W,H]=wh;
  const xs=cfg.path.map(([x])=>x*W);
  const ys=cfg.path.map(([,y])=>y*H);
  // Negative delay so each fish starts already partway through its loop, spread
  // evenly across all fish — they're distributed across the screen from frame
  // one and never bunch at the left edge. Bounded to one loop so framer always
  // plays the repeating keyframe animation (no freeze).
  const startOffset = (cfg.delay + (idx/total)*cfg.duration) % cfg.duration;
  return (
    <motion.div className="fixed pointer-events-none"
      style={{top:0,left:0,zIndex:2,opacity:cfg.opacity??0.72}}
      initial={{x:xs[0],y:ys[0]}}
      animate={{x:xs,y:ys}}
      transition={{duration:cfg.duration,delay:-startOffset,ease:"linear",
        repeat:Infinity,repeatType:"loop",
        times:cfg.path.map((_,i)=>i/(cfg.path.length-1))}}
    >
      {/* flip on an inner wrapper so it isn't overwritten by the motion transform */}
      <div style={{transform:cfg.flipX?"scaleX(-1)":undefined}}>{cfg.node}</div>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════
//  ROSTER
// ═══════════════════════════════════════════════════════

const CONFIGS: WanderCfg[] = [
  // ── Schools of fish ──
  { id:"school-blue-r",   node:<SchoolOfFish c="#7EC8E3"/>,
    path:[[-0.15,0.48],[0.25,0.45],[0.58,0.52],[0.88,0.46],[1.18,0.50]], duration:32, delay:0, opacity:0.75 },
  { id:"school-silver-l", node:<SchoolOfFish c="#A8C8D8" flipX/>,
    path:[[1.15,0.30],[0.80,0.27],[0.50,0.34],[0.20,0.28],[-0.15,0.32]], duration:36, delay:12, opacity:0.65 },
  { id:"school-green-r",  node:<SchoolOfFish c="#6ADBB4"/>,
    path:[[-0.14,0.70],[0.28,0.68],[0.60,0.74],[0.90,0.67],[1.16,0.71]], duration:40, delay:22, opacity:0.65 },
  { id:"school-pink-l",   node:<SchoolOfFish c="#FFB3C8" flipX/>,
    path:[[1.14,0.14],[0.78,0.12],[0.48,0.18],[0.18,0.12],[-0.14,0.15]], duration:34, delay:8,  opacity:0.68 },

  // ── Clownfish ──
  { id:"clown-1", node:<Clownfish w={78}/>,
    path:[[-0.1,0.40],[0.28,0.38],[0.58,0.44],[0.86,0.38],[1.14,0.41]], duration:28, delay:4, opacity:0.78 },
  { id:"clown-2", node:<Clownfish w={60}/>,
    path:[[1.12,0.62],[0.80,0.60],[0.52,0.66],[0.24,0.60],[-0.12,0.63]], duration:32, delay:18, opacity:0.68, flipX:true },

  // ── Blue tang ──
  { id:"tang-1", node:<BlueTang w={86}/>,
    path:[[-0.12,0.22],[0.24,0.20],[0.55,0.26],[0.84,0.19],[1.14,0.23]], duration:30, delay:6, opacity:0.78 },
  { id:"tang-2", node:<BlueTang w={66}/>,
    path:[[1.12,0.80],[0.78,0.77],[0.50,0.84],[0.22,0.78],[-0.12,0.81]], duration:35, delay:26, opacity:0.65, flipX:true },

  // ── Pufferfish ──
  { id:"puff-1", node:<Pufferfish w={72}/>,
    path:[[-0.1,0.56],[0.26,0.54],[0.55,0.60],[0.84,0.53],[1.12,0.57]], duration:42, delay:10, opacity:0.72 },
  { id:"puff-2", node:<Pufferfish w={55}/>,
    path:[[1.10,0.08],[0.78,0.06],[0.50,0.12],[0.22,0.06],[-0.10,0.09]], duration:48, delay:32, opacity:0.60, flipX:true },

  // ── Parrotfish ──
  { id:"parrot-1", node:<Parrotfish w={106}/>,
    path:[[-0.14,0.35],[0.22,0.33],[0.54,0.39],[0.84,0.32],[1.16,0.36]], duration:38, delay:14, opacity:0.72 },
  { id:"parrot-2", node:<Parrotfish w={82}/>,
    path:[[1.14,0.72],[0.80,0.70],[0.52,0.76],[0.24,0.70],[-0.14,0.73]], duration:44, delay:28, opacity:0.62, flipX:true },

  // ── Angelfish ──
  { id:"angel-1", node:<AngelFish w={76}/>,
    path:[[-0.1,0.25],[0.24,0.22],[0.54,0.29],[0.82,0.22],[1.12,0.26]], duration:34, delay:2, opacity:0.75 },
  { id:"angel-2", node:<AngelFish w={58}/>,
    path:[[1.10,0.64],[0.76,0.61],[0.48,0.68],[0.20,0.62],[-0.10,0.65]], duration:40, delay:20, opacity:0.62, flipX:true },

  // ── Lionfish ──
  { id:"lion-1", node:<Lionfish w={96}/>,
    path:[[-0.12,0.50],[0.24,0.48],[0.55,0.54],[0.86,0.47],[1.14,0.51]], duration:50, delay:16, opacity:0.68 },
  { id:"lion-2", node:<Lionfish w={74}/>,
    path:[[1.12,0.18],[0.80,0.15],[0.52,0.22],[0.24,0.16],[-0.12,0.19]], duration:56, delay:38, opacity:0.58, flipX:true },

  // ── Yellow tropical ──
  { id:"yellow-1", node:<TropicalYellow w={66}/>,
    path:[[-0.1,0.44],[0.26,0.42],[0.56,0.48],[0.84,0.41],[1.12,0.45]], duration:26, delay:8, opacity:0.78 },
  { id:"yellow-2", node:<TropicalYellow w={52}/>,
    path:[[1.10,0.88],[0.76,0.85],[0.48,0.91],[0.18,0.86],[-0.10,0.89]], duration:30, delay:24, opacity:0.65, flipX:true },
  { id:"yellow-3", node:<TropicalYellow w={44}/>,
    path:[[-0.08,0.12],[0.24,0.10],[0.56,0.16],[0.84,0.09],[1.10,0.13]], duration:22, delay:36, opacity:0.70 },
];

// ═══════════════════════════════════════════════════════
//  EXPORT
// ═══════════════════════════════════════════════════════

export default function FloatingCreatures() {
  return (
    <>
      {/* Wave bands at multiple depths */}
      <WaveBand top="28vh" color="rgba(255,255,255,0.04)" speed={22} amplitude={14} opacity={1}/>
      <WaveBand top="48vh" color="rgba(100,180,255,0.06)" speed={18} amplitude={18} opacity={1}/>
      <WaveBand top="66vh" color="rgba(255,255,255,0.04)" speed={26} amplitude={12} opacity={1}/>
      <WaveBand top="84vh" color="rgba(100,180,255,0.05)" speed={14} amplitude={20} opacity={1}/>

      <Bubbles/>

      {CONFIGS.map((cfg,i)=><Wanderer key={cfg.id} cfg={cfg} idx={i} total={CONFIGS.length}/>)}
    </>
  );
}
