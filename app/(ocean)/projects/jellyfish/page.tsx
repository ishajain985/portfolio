import Link from "next/link";
import JellyfishExhibition from "@/components/JellyfishExhibition";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Soft Robotic Jellyfish — Isha Jain",
  description: "7 pneumatically actuated silicone jellyfish inspired by the immortal jellyfish.",
};

const T = "#EAF2FF";

export default function JellyfishPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: "#0C5E45", opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

      {/* nav */}
      <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
        style={{ background: "rgba(12,94,69,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
        <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
          ← Isha Jain
        </Link>
        <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Hardware · Soft Robotics
        </span>
      </div>

      <div className="max-w-3xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

        {/* header */}
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
          Hardware · Creative
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "1.5rem", marginBottom: "0.8rem", flexWrap: "wrap" }}>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
            fontWeight: 300, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", margin: 0,
          }}>
            Soft Robotic Jellyfish
          </h1>
          {/* mini exhibition illustration */}
          <div style={{ flexShrink: 0, opacity: 0.85 }}>
            <JellyfishExhibition mini />
          </div>
        </div>
        <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.25rem", color: T, opacity: 0.55, marginBottom: "3rem" }}>
          seven pneumatic silicone jellyfish, part robot, part sculpture
        </p>

        <ProjectSkills id="jellyfish-hw" />

        {/* hero image */}
        <div style={{ marginBottom: "3rem", borderRadius: 18, overflow: "hidden" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jellyfish/hero.jpg" alt="Soft robotic jellyfish exhibition"
            style={{ width: "100%", display: "block", objectFit: "cover" }}/>
        </div>

        {/* intro */}
        <p style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
          fontWeight: 300, color: T, lineHeight: 1.8,
          maxWidth: 580, marginBottom: "3rem",
        }}>
          Inspired by my favourite animal, the <em>turritopsis dohrnii</em> (the immortal jellyfish),
          I created an exhibition of 7 soft robotic jellyfish. They are silicone based, using Ecoflex-30
          and Ecoflex-50, and pneumatically actuated using syringes, with fabric integrated in the
          design inspired by Thomas Jackson.
        </p>

        {/* pic grid row 1 */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "3rem" }}>
          <div style={{ borderRadius: 14, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/jellyfish/pic1.jpg" alt="Jellyfish detail"
              style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }}/>
          </div>
          <div style={{ borderRadius: 14, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/jellyfish/pic2.jpg" alt="Jellyfish mould"
              style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }}/>
          </div>
        </div>

        {/* fabrication section */}
        <p style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
          fontWeight: 300, color: T, lineHeight: 1.8,
          maxWidth: 580, marginBottom: "3rem",
        }}>
          I designed and 3D printed my own moulds, learning about wall thickness, air chamber shapes,
          and how form affects function. I fabricated everything myself using a vacuum chamber and oven
          for curing. Along the way I ran into many failure modes including popping, air gaps,
          variability in stiffness, and tubing fitting positions.
        </p>

        {/* pic 3 — full width */}
        <div style={{ borderRadius: 14, overflow: "hidden", marginBottom: "3rem" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jellyfish/pic3.jpg" alt="Fabrication process"
            style={{ width: "100%", display: "block", objectFit: "cover" }}/>
        </div>

        {/* video */}
        <div style={{ marginBottom: "3rem", maxWidth: 420 }}>
          <video
            src="/jellyfish/video.mp4"
            controls
            playsInline
            style={{ width: "100%", borderRadius: 14, display: "block" }}
          />
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.38, marginTop: "0.6rem" }}>
            inflating a finger
          </p>
        </div>

        {/* iterations */}
        <p style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
          fontWeight: 300, color: T, lineHeight: 1.8,
          maxWidth: 580, marginBottom: "3rem",
        }}>
          Through each iteration I made changes: using fabric for the bottom layer, printing separate
          moulds for the bottom layer, and adding a tubing adapter directly into the CAD. The final
          exhibition brought all 7 jellyfish together.
        </p>

        {/* pic 4 */}
        <div style={{ borderRadius: 14, overflow: "hidden", marginBottom: "3rem" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jellyfish/pic4.jpg" alt="Exhibition"
            style={{ width: "100%", display: "block", objectFit: "cover" }}/>
        </div>

        {/* closing image */}
        <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: "1rem" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jellyfish/closing.jpg" alt="The finished soft robotic jellyfish"
            style={{ width: "100%", display: "block", objectFit: "cover" }}/>
        </div>

      </div>

      {/* footer */}
      <div className="max-w-3xl mx-auto px-6 pb-12"
        style={{ borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
        <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
          ← back to work
        </Link>
      </div>

    </div>
    </>
  );
}
