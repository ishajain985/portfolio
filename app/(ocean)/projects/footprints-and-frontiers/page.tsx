import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Footprints and Frontiers — Isha Jain",
  description: "Restarting and rebranding my school's magazine as chief editor, leading a team of more than 20.",
};

const T = "#EAF2FF";
const BG = "#4338A8";

const MAG_EMBED = "https://drive.google.com/file/d/1c0l61C6Y7XxzsCPj5OJiyMDlTBN9lCrw/preview";

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
      fontWeight: 300, color: T, lineHeight: 1.8,
      maxWidth: 720, marginBottom: "2.4rem",
    }}>
      {children}
    </p>
  );
}

export default function FootprintsAndFrontiersPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(67,56,168,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Creative · Editorial
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Creative · Editorial · Leadership
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(2.8rem, 7vw, 5.4rem)",
            fontWeight: 300, color: T, lineHeight: 0.95,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            Footprints and Frontiers
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            chief editor of school magazine
          </p>

          <ProjectSkills id="magazine" />

          {/* intro */}
          <Para>
            As chief editor, I restarted my school&rsquo;s magazine, <em>Footprints and Frontiers</em>,
            rebranding it completely and leading a team of more than 20. Bringing it back to life from
            the ground up, from its identity and design to the writing itself, is one of the projects
            I am proudest of.
          </Para>

          {/* embedded magazine */}
          <div style={{ marginBottom: "1rem" }}>
            <div style={{ borderRadius: 14, overflow: "hidden", aspectRatio: "3/4", maxWidth: 540, margin: "0 auto", background: "rgba(0,0,0,0.25)", border: "1px solid rgba(234,242,255,0.12)" }}>
              <iframe
                src={MAG_EMBED}
                width="100%"
                height="100%"
                allowFullScreen
                style={{ border: "none", display: "block", width: "100%", height: "100%" }}
              />
            </div>
            <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.45, marginTop: "0.6rem", textAlign: "center" }}>
              flip through the magazine
            </p>
          </div>

        </div>

        {/* footer */}
        <div className="max-w-5xl mx-auto px-6 pb-12" style={{ borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
          <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
            ← back to work
          </Link>
        </div>

      </div>
    </>
  );
}
