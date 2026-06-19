import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Curl'y Fries — Isha Jain",
  description: "ME 210 autonomous curling robot. Stanford, Winter 2026.",
};

const T = "#EAF2FF";

// Google Drive direct URLs
const BRAINSTORMING = "/me210/brainstorming.jpg";
const FINAL_ROBOT   = "/me210/final-robot.jpg";
const DEMO_EMBED    = "https://drive.google.com/file/d/1Qz4QiavrqtMHawp2ILcpEALJFQMHzPtK/preview";

export default function ME210Page() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: "#A0156B", opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

      {/* ── nav ── */}
      <div
        className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
        style={{
          background: "rgba(160,21,107,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(234,242,255,0.1)",
        }}
      >
        <Link
          href="/"
          style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}
        >
          ← Isha Jain
        </Link>
        <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          ME 210 · Stanford
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

        {/* ── header ── */}
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
          Hardware · Software
        </p>

        <h1 style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(3rem, 8vw, 6rem)",
          fontWeight: 300, color: T,
          lineHeight: 0.9, letterSpacing: "-0.02em",
          marginBottom: "0.8rem",
        }}>
          Curl'y Fries
        </h1>

        <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.25rem", color: T, opacity: 0.55, marginBottom: "2.5rem" }}>
          a fully autonomous curling robot, built in a 2.5 week sprint
        </p>

        <ProjectSkills id="me210-sw" />

        {/* ── description ── */}
        <p style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
          fontWeight: 300, color: T, lineHeight: 1.8,
          maxWidth: 580, marginBottom: "2.5rem",
        }}>
          For Stanford's ME 210 competition, our team had 2.5 weeks to build a fully autonomous
          curling robot. I designed the omniwheel drivetrain and wrote the state machine that let
          the robot navigate the field, aim, and launch pucks.
        </p>

        {/* ── links ── */}
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
          <a
            href="https://me210-project-website.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="me210-link"
          >
            full project site →
          </a>
        </div>

        {/* ── demo video ── */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/9", background: "rgba(0,0,0,0.3)" }}>
            <iframe
              src={DEMO_EMBED}
              width="100%"
              height="100%"
              allow="autoplay"
              style={{ border: "none", display: "block", width: "100%", height: "100%" }}
            />
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.38, marginTop: "0.6rem" }}>
            demo run
          </p>
        </div>

        {/* ── photos ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAINSTORMING}
              alt="Brainstorming session"
              style={{ width: "100%", borderRadius: 14, display: "block", objectFit: "cover" }}
            />
            <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.38, marginTop: "0.6rem" }}>
              brainstorming
            </p>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={FINAL_ROBOT}
              alt="Final robot"
              style={{ width: "100%", borderRadius: 14, display: "block", objectFit: "cover" }}
            />
            <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.38, marginTop: "0.6rem" }}>
              final robot
            </p>
          </div>
        </div>

      </div>

      {/* ── footer ── */}
      <div
        className="max-w-3xl mx-auto px-6 pb-12"
        style={{ borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}
      >
        <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
          ← back to work
        </Link>
      </div>

    </div>
    </>
  );
}
