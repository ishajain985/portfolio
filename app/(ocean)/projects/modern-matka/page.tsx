import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "The Modern Matka — Isha Jain",
  description: "A machined matka built in ME 103 using the lathe, casting, bead blasting, and 3D printing.",
};

const T = "#EAF2FF";

const DECK_EMBED = "https://docs.google.com/presentation/d/1pvfeqFjBa1wTYXRmlK_jMn9kzF9hoIy6JCKjBtlm5JY/embed?start=false&loop=false";

export default function ModernMatkaPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: "#B0303A", opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

      {/* nav */}
      <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
        style={{ background: "rgba(176,48,58,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
        <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
          ← Isha Jain
        </Link>
        <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Hardware · ME 103
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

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
          The Modern Matka
        </h1>
        <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.25rem", color: T, opacity: 0.55, marginBottom: "2rem" }}>
          machining a water jug from raw stock
        </p>

        {/* skills */}
        <ProjectSkills id="me103" />

        {/* reflection */}
        <p style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
          fontWeight: 300, color: T, lineHeight: 1.8,
          maxWidth: 600, marginBottom: "1.5rem",
        }}>
          This was an emotionally tough project, and it taught me how much your sequence of
          operations, scoping, and workholding really matter. Using the radius cutter on the lathe
          took a lot of calculation to get right.
        </p>
        <p style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
          fontWeight: 300, color: T, lineHeight: 1.8,
          maxWidth: 600, marginBottom: "3rem",
        }}>
          Workholding was the hardest part. When I was shaping the bottom of the jug, there was so
          much mass that it kept flying out of the lathe. I ended up putting a small hole in the
          bottom on the mill, then holding the piece from both sides to keep it stable.
        </p>

        {/* embedded deck */}
        <div style={{
          borderRadius: 14,
          overflow: "hidden",
          aspectRatio: "16/9",
          background: "rgba(0,0,0,0.25)",
          border: "1px solid rgba(234,242,255,0.1)",
        }}>
          <iframe
            src={DECK_EMBED}
            width="100%"
            height="100%"
            allowFullScreen
            style={{ border: "none", display: "block", width: "100%", height: "100%" }}
          />
        </div>
        <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.38, marginTop: "0.7rem" }}>
          the full project deck
        </p>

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
