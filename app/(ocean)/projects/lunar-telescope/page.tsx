import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Lunar Crater Radio Telescope — Isha Jain",
  description: "Reflector mesh prototypes for NASA JPL's Lunar Crater Radio Telescope, built in Stanford's Morphing Space Structures Lab.",
};

const T = "#EAF2FF";
const BG = "#1B2B5E";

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

function Photo({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure style={{ margin: 0 }}>
      <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block" }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.95rem", color: T, opacity: 0.5, marginTop: "0.5rem" }}>
        {caption}
      </figcaption>
    </figure>
  );
}

export default function LunarTelescopePage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(27,43,94,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Hardware · Space Structures
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Hardware · Morphing Space Structures Lab, Stanford
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 300, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            Lunar Crater Radio Telescope
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            a quarter helping prototype reflector mesh for NASA JPL
          </p>

          <ProjectSkills id="lcrt" />

          <Para>
            The Lunar Crater Radio Telescope is a NASA JPL concept for a radio telescope built inside a crater on the
            far side of the Moon. Instead of a rigid dish, a lightweight wire mesh would be suspended across the
            crater and pulled into a parabolic shape. For a quarter, I worked part-time as an undergraduate
            researcher in Stanford&rsquo;s Morphing Space Structures Lab, helping design, build, and test reflector
            mesh prototypes for the project.
          </Para>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem", marginBottom: "3rem", maxWidth: 1000 }}>
            <Photo src="/lunar-telescope/testbed.jpg"
              alt="The lab's decagonal testbed: a fiberglass rim on an aluminum frame holding a cable net and reflector mesh"
              caption="the lab's reflector mesh testbed" />
            <Photo src="/lunar-telescope/node-prototype.jpg"
              alt="A small 3D-printed frame with reflector mesh attached by metal clips, on a workbench"
              caption="a small-scale prototype on my bench" />
          </div>

          <Para>
            It was my first time working on a space structure, and I learned a lot about how much care it takes to
            get a soft, floppy material to hold a precise shape.
          </Para>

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
