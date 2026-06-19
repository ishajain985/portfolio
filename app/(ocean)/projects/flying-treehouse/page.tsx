import Link from "next/link";
import { TREEHOUSE_CHARACTERS } from "@/components/TreehouseCharacters";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Flying Treehouse — Isha Jain",
  description: "A sketch comedy group that turns second graders' stories into original skits.",
};

// Sunny marigold theme with warm dark text, for the most joyful project.
const T = "#3A2A03";
const BG = "#F5B301";

const GRID_PHOTOS: { src: string; caption: string }[] = [
  { src: "/flying-treehouse/pic-banner.jpg",    caption: "on stage in front of the banner" },
  { src: "/flying-treehouse/pic-props.jpg",     caption: "props from the four-day sprint (yes, a giant sock)" },
  { src: "/flying-treehouse/pic-costumes.jpg",  caption: "wigs and tutus, ready to go on" },
  { src: "/flying-treehouse/pic-santa.jpg",     caption: "Santa hat and all" },
  { src: "/flying-treehouse/pic-rehearsal.jpg", caption: "mid-rehearsal" },
  { src: "/flying-treehouse/pic-huddle.jpg",    caption: "a backstage huddle before going on" },
];

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
      fontWeight: 400, color: T, lineHeight: 1.8,
      maxWidth: 720, marginBottom: "2.2rem",
    }}>
      {children}
    </p>
  );
}

export default function FlyingTreehousePage() {
  return (
    <>
      {/* sunny colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.95, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(245,179,1,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(58,42,3,0.14)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.6, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.5, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Creative · Sketch Comedy
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.5, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Creative · Theater · Teaching
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 400, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            Flying Treehouse
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.7, marginBottom: "3rem" }}>
            sketch comedy from second graders&rsquo; imaginations
          </p>

          <ProjectSkills id="treehouse" dark />

          {/* intro */}
          <Para>
            Flying Treehouse is one of my favourite parts of Stanford. It is a sketch comedy group
            where we teach creative writing to second graders, then transform their stories into
            original skits. Over the quarter we write scripts inspired by the kids&rsquo; ideas, but the
            actual show comes together in a whirlwind four-day sprint: directing, blocking, building
            props, rehearsing, and performing for both the children and a Stanford audience.
          </Para>

          {/* characters */}
          <h2 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            fontWeight: 400, color: T, marginTop: "1rem", marginBottom: "0.4rem",
          }}>
            a few of my favourite roles
          </h2>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.1rem", color: T, opacity: 0.6, marginBottom: "2rem" }}>
            Santa Claus, Monster Cookie, King Dinosaur, a sock, and Dora the Dolphin
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", justifyContent: "center", marginBottom: "3.5rem" }}>
            {TREEHOUSE_CHARACTERS.map(({ Comp, label }, i) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", width: 120 }}>
                <div style={{ animation: `gentleBob ${4 + (i % 3)}s ease-in-out ${i * 0.4}s infinite` }}>
                  <Comp w={104} />
                </div>
                <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1rem", color: T, opacity: 0.75, textAlign: "center", lineHeight: 1.1 }}>
                  {label}
                </p>
              </div>
            ))}
          </div>

          {/* hero photo */}
          <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(58,42,3,0.15)", marginBottom: "3rem" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/flying-treehouse/pic-hero.jpg" alt="The whole cast opening their show"
              style={{ width: "100%", display: "block" }} />
          </div>

          {/* reflection */}
          <Para>
            I love Flying Treehouse because there is something uniquely joyful about creating an
            entire show from scratch with a team in just a few days. It has also been a way for me to
            tap into my creative and silly side.
          </Para>

          {/* photo grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "3rem" }}>
            {GRID_PHOTOS.map((p) => (
              <div key={p.src} style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(58,42,3,0.15)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.caption} style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }} />
              </div>
            ))}
          </div>

          {/* closing lineup */}
          <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(58,42,3,0.15)" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/flying-treehouse/pic-lineup.jpg" alt="The full lineup with their props"
              style={{ width: "100%", display: "block" }} />
          </div>

        </div>

        {/* footer */}
        <div className="max-w-5xl mx-auto px-6 pb-12" style={{ borderTop: "1px solid rgba(58,42,3,0.14)", paddingTop: "2rem" }}>
          <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.55, textDecoration: "none" }}>
            ← back to work
          </Link>
        </div>

      </div>
    </>
  );
}
