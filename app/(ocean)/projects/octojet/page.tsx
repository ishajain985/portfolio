import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "OCTOJET — Isha Jain",
  description: "A soft, single-actuator jet thruster inspired by octopus propulsion, built in Stanford ME 303.",
};

const T = "#EAF2FF";
const BG = "#3B2A78";

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
      fontWeight: 300, color: T, lineHeight: 1.8,
      marginBottom: "2.2rem", maxWidth: 820,
    }}>
      {children}
    </p>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1rem", color: T, opacity: 0.45, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.2rem" }}>
      {children}
    </p>
  );
}

function Photo({ src, alt, caption, maxWidth }: { src: string; alt: string; caption: string; maxWidth?: number }) {
  return (
    <figure style={{ margin: "0 0 3.5rem", maxWidth }}>
      <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block" }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.95rem", color: T, opacity: 0.5, marginTop: "0.6rem" }}>
        {caption}
      </figcaption>
    </figure>
  );
}

const STATS = [
  { v: "32 mL", l: "of water per stroke" },
  { v: "~0.75 s", l: "to fire one jet" },
  { v: "3.3 kPa", l: "peak balloon pressure" },
  { v: "~4 mN", l: "estimated thrust" },
];

const CYCLE = [
  { n: "1", t: "Inflate", d: "Push the syringe to pump 32 mL of water into the balloon in about 0.75 s." },
  { n: "2", t: "Jet", d: "The balloon grows from the top down. It seals the one-way valve and pushes water out of the 24 mm outlet." },
  { n: "3", t: "Refill", d: "Pull the syringe back. The balloon deflates, the valve opens, and fresh water flows in for the next jet." },
];

const PARTS = [
  { t: "Shell", d: "A tapered PLA shell printed in three parts that screw together, with hoop ribs and fins for stiffness. The taper means the water at the top leaves first." },
  { t: "Balloon", d: "Molded from Ecoflex 00-20. The wall thickens from 1.27 mm at the top to 2.5 mm at the tip, so it inflates top-down. We tried 00-10 too, but 00-20 worked better with our syringe." },
  { t: "Plate", d: "A rigid PETG plate holds the balloon. The Ecoflex is poured straight into its 15% gyroid infill for a strong soft-to-rigid bond." },
  { t: "Valve", d: "A printed PLA one-way valve with an embedded o-ring. It closes when the balloon inflates and opens when it deflates, so the jet only goes one way." },
];

// simple cross-section diagram of the thruster
function Diagram() {
  const stroke = "rgba(234,242,255,0.85)";
  const dim = "rgba(234,242,255,0.55)";
  const lbl = { fontFamily: "var(--font-inter), sans-serif", fontSize: 11, fill: T } as const;
  return (
    <svg viewBox="0 0 420 330" role="img" aria-label="Cross-section of OCTOJET: one-way valve at the top, balloon hanging from a rigid plate inside a tapered shell, outlet at the bottom"
      style={{ width: "100%", maxWidth: 460, display: "block" }}>
      {/* water */}
      <path d="M150 62 L270 62 L300 270 L120 270 Z" fill="rgba(120,190,255,0.18)" />
      {/* shell */}
      <path d="M150 62 L120 270 M270 62 L300 270" stroke={stroke} strokeWidth={3} fill="none" />
      <path d="M150 62 L190 62 M230 62 L270 62" stroke={stroke} strokeWidth={3} />
      {/* valve */}
      <rect x="190" y="44" width="40" height="14" rx="3" fill="none" stroke={stroke} strokeWidth={2} />
      <path d="M210 20 L210 40" stroke={dim} strokeWidth={1.5} markerEnd="url(#ar)" />
      {/* plate */}
      <rect x="165" y="80" width="90" height="10" rx="2" fill="rgba(234,242,255,0.75)" />
      {/* balloon */}
      <path d="M175 90 C150 150 165 220 210 228 C255 220 270 150 245 90 Z" fill="rgba(255,176,110,0.55)" stroke="rgba(255,205,150,0.95)" strokeWidth={2} />
      {/* syringe tube */}
      <path d="M210 80 L210 30 L330 30" stroke={dim} strokeWidth={1.5} strokeDasharray="4 3" fill="none" />
      {/* outlet jet */}
      <path d="M185 280 L185 312 M210 280 L210 318 M235 280 L235 312" stroke="rgba(120,190,255,0.8)" strokeWidth={2} markerEnd="url(#ar2)" />
      <defs>
        <marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill={dim} />
        </marker>
        <marker id="ar2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill="rgba(120,190,255,0.8)" />
        </marker>
      </defs>
      {/* labels */}
      <text x="238" y="52" style={lbl}>one-way valve</text>
      <text x="334" y="34" style={lbl}>to syringe</text>
      <text x="20" y="88" style={lbl}>rigid plate</text>
      <path d="M78 85 L163 85" stroke={dim} strokeWidth={1} />
      <text x="20" y="160" style={lbl}>balloon (thin top,</text>
      <text x="20" y="174" style={lbl}>thick tip)</text>
      <path d="M118 165 L165 165" stroke={dim} strokeWidth={1} />
      <text x="300" y="160" style={lbl}>tapered shell</text>
      <path d="M298 156 L282 156" stroke={dim} strokeWidth={1} />
      <text x="250" y="312" style={lbl}>jet out (24 mm)</text>
    </svg>
  );
}

export default function OctojetPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(59,42,120,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Hardware · Soft Robotics
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Hardware · ME 303: Soft Composites &amp; Soft Robotics
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 300, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            OCTOJET
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            a soft, octopus-inspired jet thruster driven by one balloon
          </p>

          <ProjectSkills id="octojet" />

          <Para>
            Soft robotic swimmers usually rely on fins or fingers, which snag in tight gaps and need complex
            control. Octopuses and squid move differently: they fill their mantle with water and squeeze it
            out as a jet. In a team of four, we built OCTOJET, a compact soft thruster that copies that motion with a single input. One syringe
            inflates one balloon, and a passive valve does the rest. The long-term idea is a small swimmer
            with a micro-camera that can slip into coral reefs and inspect them without damaging them.
          </Para>

          <Photo src="/octojet/tank-test.jpg" maxWidth={760}
            alt="The white 3D-printed OCTOJET shell held underwater in a clear tank, with tubing running to the syringe"
            caption="OCTOJET in the test tank, tubing running out to the syringe" />

          {/* stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0.8rem", marginBottom: "3.5rem" }}>
            {STATS.map((s) => (
              <div key={s.l} style={{ borderRadius: 14, border: "1px solid rgba(234,242,255,0.16)", background: "rgba(255,255,255,0.05)", padding: "1.1rem 1.2rem" }}>
                <p style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "2rem", fontWeight: 400, color: T, margin: 0, lineHeight: 1 }}>{s.v}</p>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem", color: T, opacity: 0.6, margin: "0.4rem 0 0" }}>{s.l}</p>
              </div>
            ))}
          </div>

          {/* how it works */}
          <Label>how it works</Label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "2.5rem", alignItems: "center", marginBottom: "3.5rem" }}>
            <div style={{ flex: "1 1 300px", maxWidth: 460 }}>
              <Diagram />
            </div>
            <ol style={{ flex: "1 1 300px", listStyle: "none", padding: 0, margin: 0 }}>
              {CYCLE.map((c) => (
                <li key={c.n} style={{ display: "flex", gap: "1rem", marginBottom: "1.4rem" }}>
                  <span style={{ flexShrink: 0, width: 32, height: 32, borderRadius: 100, border: "1.5px solid rgba(234,242,255,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-inter)", fontSize: "0.8rem" }}>{c.n}</span>
                  <div>
                    <p style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "1.4rem", color: T, margin: "0 0 0.2rem" }}>{c.t}</p>
                    <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", fontWeight: 300, color: T, opacity: 0.78, lineHeight: 1.65, margin: 0 }}>{c.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* design */}
          <Label>design</Label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem", marginBottom: "3.5rem" }}>
            {PARTS.map((p) => (
              <div key={p.t} style={{ borderRadius: 16, border: "1px solid rgba(234,242,255,0.16)", background: "rgba(255,255,255,0.05)", padding: "1.3rem 1.3rem" }}>
                <h2 style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "1.6rem", fontWeight: 400, color: T, margin: "0 0 0.6rem" }}>{p.t}</h2>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.88rem", fontWeight: 300, color: T, opacity: 0.78, lineHeight: 1.65, margin: 0 }}>{p.d}</p>
              </div>
            ))}
          </div>

          {/* simulation */}
          <Label>simulation</Label>
          <Para>
            To size the shell, we needed to know what shape the balloon takes as it fills. We built
            a 3D finite element model in Abaqus, treating Ecoflex 00-20 as a Neo-Hookean hyperelastic
            material and the water as an incompressible fluid cavity filled from 0 to 100 mL. Getting it to
            mesh at all took work: global seeds alone failed, so we switched to mesh controls and about 31k
            quadratic hybrid tetrahedra. The model confirmed the balloon inflates top-down. The wall hits
            its 100% strain limit at 32 mL, when the balloon is about 37 mm wide, which set both the shell
            size and the syringe stroke. Pressure peaks at 3.3 kPa around 36 mL, then drops as inflation
            becomes unstable.
          </Para>

          {/* iteration + next */}
          <Label>iterating</Label>
          <Para>
            Our first balloon was a cone; the second was a bulb with a manufacturing flaw that made the walls
            uneven; the third used a new wall gradient. Hanging the balloon from the top of the shell instead
            of the bottom gave more thrust, and adding an o-ring to the valve stopped water leaking out the
            wrong way. One honest limitation: pushing water through a syringe by hand takes a lot of force.
            A real version would use a small pump, which would also let it be controlled remotely. Next we
            want to use the simulated balloon shape to design a shell that the balloon meets top-first, test
            other Ecoflex grades for marine durability versus thrust, and measure thrust in a tank to check
            our ~4 mN estimate.
          </Para>

          {/* poster */}
          <Label>the poster</Label>
          <figure style={{ margin: "0 0 3.5rem" }}>
            <a href="/octojet/poster.pdf" target="_blank" rel="noopener noreferrer" style={{ display: "block", borderRadius: 16, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)", background: "#fff" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/octojet/poster.jpg" alt="The OCTOJET ME 303 poster: background, design process, Abaqus simulation, fabrication, actuation cycle and next steps" style={{ width: "100%", display: "block" }} />
            </a>
            <figcaption style={{ display: "flex", flexWrap: "wrap", gap: "0.8rem", alignItems: "center", justifyContent: "space-between", marginTop: "0.8rem" }}>
              <span style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.95rem", color: T, opacity: 0.5 }}>
                our final poster for the ME 303 showcase (tap to open full size)
              </span>
              <a href="/octojet/poster.pdf" target="_blank" rel="noopener noreferrer" className="hero-cta" style={{ fontSize: "0.72rem" }}>
                open poster (PDF)
              </a>
            </figcaption>
          </figure>

          <Photo src="/octojet/team-poster.jpg" maxWidth={900}
            alt="The OCTOJET team standing beside the poster and test tank at the ME 303 showcase"
            caption="our team with the poster and test tank at the ME 303 showcase" />

        </div>

        {/* footer */}
        <div className="max-w-6xl mx-auto px-6 pb-12" style={{ borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
          <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
            ← back to work
          </Link>
        </div>

      </div>
    </>
  );
}
