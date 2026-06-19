import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "SENSA — Isha Jain",
  description: "Designing and launching Impact Labs, a hands-on social entrepreneurship bootcamp, with Stanford's SENSA.",
};

const T = "#EAF2FF";
const BG = "#1A7D45";

const VIDEO_EMBED = "https://drive.google.com/file/d/1JKCK_6FYJ7uYfgfwCupAb7hEgeZOxCmT/preview";

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
      fontWeight: 300, color: T, lineHeight: 1.8,
      marginBottom: "2.2rem",
    }}>
      {children}
    </p>
  );
}

// small floated photo so the writeup wraps around it
function FloatFig({ src, alt, caption, side, white = false }: { src: string; alt: string; caption: string; side: "left" | "right"; white?: boolean }) {
  return (
    <figure style={{
      float: side,
      width: "clamp(150px, 33%, 230px)",
      margin: side === "left" ? "0.3rem 1.5rem 0.8rem 0" : "0.3rem 0 0.8rem 1.5rem",
    }}>
      <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)", background: white ? "rgba(255,255,255,0.96)" : "transparent", padding: white ? 10 : 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block", borderRadius: white ? 6 : 0 }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.82rem", color: T, opacity: 0.5, marginTop: "0.4rem", lineHeight: 1.3 }}>
        {caption}
      </figcaption>
    </figure>
  );
}

function GridFig({ src, alt }: { src: string; alt: string }) {
  return (
    <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} style={{ width: "100%", aspectRatio: "3/2", objectFit: "cover", display: "block" }} />
    </div>
  );
}

export default function SensaPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(26,125,69,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Design &amp; Impact · Entrepreneurship
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "1.2rem" }}>
            Design &amp; Impact · Social Entrepreneurship
          </p>

          {/* logo + title */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", marginBottom: "0.8rem", flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.96)", borderRadius: 16, padding: "0.6rem", flexShrink: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sensa/logo.jpg" alt="SENSA logo" style={{ height: 64, width: 64, objectFit: "contain", display: "block" }} />
            </div>
            <h1 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 300, color: T, lineHeight: 0.92,
              letterSpacing: "-0.02em", margin: 0,
            }}>
              SENSA
            </h1>
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            a student entrepreneurship club I help lead
          </p>

          <ProjectSkills id="sensa" />

          {/* intro */}
          <FloatFig src="/sensa/impact-labs-logo.jpg" alt="Impact Labs logo" caption="Impact Labs, the initiative we built" side="right" white />
          <Para>
            As part of the Stanford Social Entrepreneurial Students&rsquo; Association (SENSA), Stanford&rsquo;s
            social entrepreneurship club, Toby and I designed and launched a new initiative from scratch
            called <em>Impact Labs</em>. We wanted to create a hands-on bootcamp where freshmen could learn
            social entrepreneurship by actually practicing it: going into the world to understand
            problems, talking to real people, building prototypes, and testing ideas that could improve
            campus and community life.
          </Para>

          {/* program */}
          <FloatFig src="/sensa/needfinding.jpg" alt="Needfinding trip to San Francisco" caption="a needfinding trip to San Francisco" side="left" />
          <FloatFig src="/sensa/scavenger.jpg" alt="Scavenger hunt social event" caption="social events, like a scavenger hunt" side="right" />
          <Para>
            Over the quarter, we built the full program experience, from curriculum and workshops to
            mentorship, community-building, partnerships, and Demo Day. We ran social events like a
            scavenger hunt, organized a needfinding trip to San Francisco where teams created mini
            movies, hosted practical workshops on topics like consulting, presenting, and photography,
            and paired each team with a mentor to guide their thinking. We also ran a design hackathon
            with the Agaram Foundation and raised $600 toward funding a baby incubator in Sudan through
            Embrace Global.
          </Para>

          {/* agaram */}
          <figure style={{ clear: "both", margin: "0 0 2.6rem", maxWidth: 380 }}>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sensa/agaram.jpg" alt="Design hackathon with the Agaram Foundation" style={{ width: "100%", display: "block" }} />
            </div>
            <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.85rem", color: T, opacity: 0.5, marginTop: "0.4rem" }}>
              the design hackathon with the Agaram Foundation
            </figcaption>
          </figure>

          {/* prototypes + demo day */}
          <Para>
            The cohort worked on real prototypes addressing problems in food waste, sustainability,
            student engagement, wellness, and transportation. One of the most meaningful parts of the
            experience was watching teams move from vague observations about campus life to tangible
            prototypes and live pitches. At our final Demo Day, students presented their work through
            exhibitions and pitches in front of judges from across entrepreneurship, design, education,
            and social impact. Check out a clip from our Demo Day below.
          </Para>

          {/* demo day grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1.5rem" }}>
            <GridFig src="/sensa/demo-woowop.jpg" alt="Team Woo Wop at Demo Day" />
            <GridFig src="/sensa/demo-treebites.jpg" alt="Team Tree Bites at Demo Day" />
            <GridFig src="/sensa/demo-wayfinder.jpg" alt="Team Wayfinder at Demo Day" />
            <GridFig src="/sensa/demo-bikepact.jpg" alt="Team Bike Pact at Demo Day" />
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.88rem", color: T, opacity: 0.5, marginBottom: "2.5rem" }}>
            teams and their prototypes at Demo Day
          </p>

          {/* demo day video */}
          <div style={{ marginBottom: "3rem" }}>
            <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/9", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(234,242,255,0.12)" }}>
              <iframe
                src={VIDEO_EMBED}
                width="100%"
                height="100%"
                allow="autoplay"
                allowFullScreen
                style={{ border: "none", display: "block", width: "100%", height: "100%" }}
              />
            </div>
            <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.45, marginTop: "0.6rem" }}>
              a clip from Demo Day
            </p>
          </div>

          {/* reflection */}
          <FloatFig src="/sensa/cohort.jpg" alt="The Impact Labs cohort" caption="the Impact Labs cohort" side="right" />
          <Para>
            Building Impact Labs taught me how to create structure without removing creativity, support
            teams through ambiguity, and turn an idea for a program into a living community. I am now
            stepping into the role of SENSA President, where I hope to continue growing SENSA as a place
            for students to build thoughtful, responsible, and impact-driven ventures.
          </Para>

        </div>

        {/* footer */}
        <div className="max-w-5xl mx-auto px-6 pb-12" style={{ clear: "both", borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
          <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
            ← back to work
          </Link>
        </div>

      </div>
    </>
  );
}
