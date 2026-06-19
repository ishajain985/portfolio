import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Musea — Isha Jain",
  description: "An open-source personalized museum tour web app, built with the Asian Art Museum.",
};

const T = "#EAF2FF";

const DECK_EMBED = "https://drive.google.com/file/d/1_WGjcK2j5N0K4bdIDbdEHO9fxfAZeocW/preview";

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure style={{ margin: 0, marginBottom: "3rem" }}>
      <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.1)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block" }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.92rem", color: T, opacity: 0.45, marginTop: "0.7rem" }}>
        {caption}
      </figcaption>
    </figure>
  );
}

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
      fontWeight: 300, color: T, lineHeight: 1.8,
      maxWidth: 600, marginBottom: "3rem",
    }}>
      {children}
    </p>
  );
}

// small hand-drawn hub of the six core features
function FeatureDiagram() {
  const cx = 310, cy = 190;
  const nodes = [
    { x: 310, y: 54,  label: "Path generation" },
    { x: 530, y: 120, label: "Personalized recs" },
    { x: 530, y: 260, label: "Audio guide" },
    { x: 310, y: 326, label: "Collections" },
    { x: 90,  y: 260, label: "Talk to me" },
    { x: 90,  y: 120, label: "Semantic search" },
  ];
  return (
    <figure style={{ margin: "0 0 3rem" }}>
      <svg viewBox="0 0 620 380" style={{ width: "100%", maxWidth: 560, display: "block", margin: "0 auto" }}>
        {nodes.map((n) => (
          <line key={`l-${n.label}`} x1={cx} y1={cy} x2={n.x} y2={n.y} stroke="rgba(234,242,255,0.3)" strokeWidth="1.5" />
        ))}
        <circle cx={cx} cy={cy} r="52" fill="rgba(255,255,255,0.16)" stroke="rgba(234,242,255,0.5)" strokeWidth="1.5" />
        <text x={cx} y={cy} textAnchor="middle" dominantBaseline="central" fill={T} style={{ fontFamily: "var(--font-cormorant), serif", fontSize: 27 }}>
          Musea
        </text>
        {nodes.map((n) => (
          <g key={n.label}>
            <rect x={n.x - 73} y={n.y - 21} width="146" height="42" rx="21" fill="rgba(255,255,255,0.08)" stroke="rgba(234,242,255,0.34)" strokeWidth="1.2" />
            <text x={n.x} y={n.y} textAnchor="middle" dominantBaseline="central" fill={T} style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: 13 }}>
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.92rem", color: T, opacity: 0.5, marginTop: "0.7rem", textAlign: "center" }}>
        six core features, all built around the visit
      </figcaption>
    </figure>
  );
}

export default function MuseaPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: "#0E5C5C", opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

      {/* nav */}
      <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
        style={{ background: "rgba(14,92,92,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
        <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
          ← Isha Jain
        </Link>
        <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Software · CS Capstone
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

        {/* header */}
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "1.2rem" }}>
          Software · CS Capstone · Asian Art Museum
        </p>

        {/* logo + title */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", marginBottom: "0.8rem", flexWrap: "wrap" }}>
          <div style={{ background: "rgba(255,255,255,0.96)", borderRadius: 14, padding: "0.7rem 1rem", flexShrink: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/musea/logo.svg" alt="Musea logo" style={{ height: 44, display: "block" }} />
          </div>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 300, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", margin: 0,
          }}>
            Musea
          </h1>
        </div>
        <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.25rem", color: T, opacity: 0.55, marginBottom: "2.5rem" }}>
          personalized AI museum tours, built with the Asian Art Museum
        </p>

        <ProjectSkills id="musea" />

        {/* links */}
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
          <a href="https://www.musea.show/" target="_blank" rel="noopener noreferrer" className="me210-link">
            visit the web app →
          </a>
          <a href="https://canva.link/1ghkeae7g0lkgd2" target="_blank" rel="noopener noreferrer" className="me210-link">
            watch the demo →
          </a>
          <a href="https://github.com/ishajain985/AAM-2" target="_blank" rel="noopener noreferrer" className="me210-link">
            view the code →
          </a>
        </div>

        {/* intro */}
        <Para>
          For my Computer Science capstone, I worked with three teammates in collaboration with the
          Asian Art Museum in San Francisco to make the museum experience more intentional, personal,
          and creative for young people. We created Musea, an open-source personalized tour web app
          that generates custom museum routes and artwork recommendations based on a visitor&rsquo;s
          searched words, interests, and previously liked artworks.
        </Para>

        {/* core features */}
        <Para>
          Musea brings together six core features into one self-directed visit: semantic search,
          path generation, an audio guide, personalized recommendations, collections, and a
          &ldquo;talk to me&rdquo; conversation mode.
        </Para>

        <FeatureDiagram />

        {/* the full deck */}
        <div style={{ marginBottom: "3rem" }}>
          <div style={{ borderRadius: 14, overflow: "hidden", aspectRatio: "16/9", background: "rgba(0,0,0,0.25)", border: "1px solid rgba(234,242,255,0.12)" }}>
            <iframe
              src={DECK_EMBED}
              width="100%"
              height="100%"
              allow="autoplay"
              allowFullScreen
              style={{ border: "none", display: "block", width: "100%", height: "100%" }}
            />
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.45, marginTop: "0.6rem" }}>
            the full project deck
          </p>
        </div>

        {/* Amsterdam */}
        <Para>
          One of the highlights was traveling to Amsterdam with my team to demo Musea to the Stedelijk
          Museum and the Mauritshuis. The conversations and feedback we received helped us refine our
          core value proposition: personalized tour generation directly on museum maps, allowing
          visitors to move through a collection in a way that feels self-directed.
        </Para>

        <Figure
          src="/musea/in-the-wild.png"
          alt="The team testing Musea on the museum floor in the Netherlands"
          caption="in the wild: carrying Musea onto the museum floor across the Netherlands"
        />

        <Figure
          src="/musea/feature-navigate.png"
          alt="Interactive floorplan with a generated route"
          caption="an interactive floorplan places you in the building and lays a route over the map"
        />

        {/* my role */}
        <Para>
          I worked across the stack on audio guide generation, semantic search, personalized
          recommendations, the collections feature, and pathfinding. Through the project, I learned a
          lot about both backend and frontend development, including building recommendation pipelines,
          working with artwork metadata and embeddings, and turning ambiguous user feedback into
          concrete product decisions.
        </Para>

        <Para>
          More broadly, Musea taught me how to balance technology supporting cultural exploration
          without replacing the wonder of being in a museum.
        </Para>

        <Figure
          src="/musea/team.png"
          alt="The Musea team"
          caption="the team, with our partner at the Asian Art Museum and our Stanford CS 210 faculty"
        />

      </div>

      {/* footer */}
      <div className="max-w-3xl mx-auto px-6 pb-12" style={{ borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
        <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
          ← back to work
        </Link>
      </div>

    </div>
    </>
  );
}
