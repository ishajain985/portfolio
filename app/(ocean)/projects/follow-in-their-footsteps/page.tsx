import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Follow in Their Footsteps — Isha Jain",
  description: "A four-episode YouTube talk show highlighting women scientists, created for Nisaba Education.",
};

const T = "#EAF2FF";
const BG = "#BC3B66";

const VIDEO_EMBED = "https://www.youtube.com/embed/PDAsDWvdipw";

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

export default function FollowInTheirFootstepsPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(188,59,102,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Design &amp; Impact · Nisaba Education
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Design &amp; Impact · Storytelling · Nisaba Education
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(2.8rem, 7vw, 5.4rem)",
            fontWeight: 300, color: T, lineHeight: 0.95,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            Follow in Their Footsteps
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            talk show for Nisaba Education
          </p>

          <ProjectSkills id="nisaba" />

          {/* intro */}
          <Para>
            In the summer of 2022, I worked with Nisaba Education, where I began by supporting social
            media and marketing before creating <em>Follow in Their Footsteps</em>, a YouTube talk show
            highlighting women scientists.
          </Para>

          <Para>
            I planned, scripted, hosted, and edited the four-episode series end to end. The project was
            rooted in the importance of increasing women role models in science, especially in India,
            where representation is critical to addressing the gender divide in STEM. Building the series
            helped me realize how much I love creating projects that combine storytelling, education,
            and impact.
          </Para>

          {/* episode video */}
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.15rem", color: T, opacity: 0.7, marginBottom: "1rem" }}>
            Check out one of the episodes:
          </p>
          <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/9", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(234,242,255,0.12)" }}>
            <iframe
              src={VIDEO_EMBED}
              width="100%"
              height="100%"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{ border: "none", display: "block", width: "100%", height: "100%" }}
            />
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
