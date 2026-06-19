import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Pullback Car — Isha Jain",
  description: "A pullback car built in ME 102, exploring mechanism design through constant iteration.",
};

const T = "#EAF2FF";

const DECK_EMBED = "https://drive.google.com/file/d/12lUT-f75kDmvFT49LFoE7tSnKW267Kvg/preview";

export default function PullbackCarPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: "#C25A0C", opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

      {/* nav */}
      <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
        style={{ background: "rgba(194,90,12,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
        <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
          ← Isha Jain
        </Link>
        <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Hardware · ME 102
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

        {/* header */}
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
          Hardware · Mechanical Engineering
        </p>
        <h1 style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 300, color: T, lineHeight: 0.92,
          letterSpacing: "-0.02em", marginBottom: "0.8rem",
        }}>
          Pullback Car
        </h1>
        <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.25rem", color: T, opacity: 0.55, marginBottom: "2.5rem" }}>
          a wind-up pullback car, built through constant iteration
        </p>

        <ProjectSkills id="me102" />

        {/* intro */}
        <p style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
          fontWeight: 300, color: T, lineHeight: 1.8,
          maxWidth: 720, marginBottom: "3rem",
        }}>
          This project helped me understand different mechanisms and machines to a much deeper
          level, and the extremely rewarding but exhausting process of constant reiteration
          and prototyping.
        </p>

        {/* embedded deck */}
        <div style={{
          borderRadius: 14,
          overflow: "hidden",
          aspectRatio: "16/10",
          background: "rgba(0,0,0,0.25)",
          border: "1px solid rgba(234,242,255,0.1)",
        }}>
          <iframe
            src={DECK_EMBED}
            width="100%"
            height="100%"
            allow="autoplay"
            allowFullScreen
            style={{ border: "none", display: "block", width: "100%", height: "100%" }}
          />
        </div>
        <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.38, marginTop: "0.7rem" }}>
          the full project deck
        </p>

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
