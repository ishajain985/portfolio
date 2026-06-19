import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Curiosity Catalyst — Isha Jain",
  description: "A 36-hour build: Plato, a curious cat that lives on your screen and learns how you learn.",
};

const T = "#EAF2FF";
const BG = "#2353C9";

const DEMO_EMBED = "https://www.youtube.com/embed/yjS9LLQ7KOE";

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
      fontWeight: 300, color: T, lineHeight: 1.8,
      maxWidth: 720, marginBottom: "2.2rem",
    }}>
      {children}
    </p>
  );
}

function Heading({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
      fontWeight: 300, color: T, letterSpacing: "-0.01em",
      marginTop: "3rem", marginBottom: "1.2rem",
    }}>
      {children}
    </h2>
  );
}

export default function CuriosityCatalystPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(35,83,201,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Software · TreeHacks 2026
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Software · Multi-agent · 36-hour hackathon
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 300, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            Curiosity Catalyst
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.25rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            an AI tutor, Plato the cat, that learns how you learn
          </p>

          <ProjectSkills id="curiosity" />

          {/* links */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
            <a href="https://github.com/ishajain985/TreeHacks-2026v" target="_blank" rel="noopener noreferrer" className="me210-link">
              view the code →
            </a>
          </div>

          {/* demo video */}
          <div style={{ marginBottom: "3.5rem" }}>
            <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/9", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(234,242,255,0.12)" }}>
              <iframe
                src={DEMO_EMBED}
                width="100%"
                height="100%"
                allow="autoplay"
                allowFullScreen
                style={{ border: "none", display: "block", width: "100%", height: "100%" }}
              />
            </div>
            <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.4, marginTop: "0.6rem" }}>
              Plato in action
            </p>
          </div>

          {/* inspiration */}
          <Para>
            LLMs at your fingertips can quietly erode critical thinking. We wanted the opposite. In
            36 hours we built Curiosity Catalyst, starring Plato, a very curious, very alive cat that
            lives on your screen.
          </Para>

          <Heading>What it does</Heading>
          <Para>
            Plato floats on your desktop, watches how you work, reads the content on your screen, and
            infers your level of understanding. When the moment is right he opens a side panel with
            three lenses of learning: conceptual, to strengthen foundations; application, to iterate
            on problems; and extension, to push your understanding further.
          </Para>
          <Para>
            Using Bayesian Knowledge Tracing, Plato builds a confidence-weighted map of what you
            actually know and deploys the right agent, switching between them dynamically and
            completely unprompted. When it helps, he generates a custom visualization to layer
            abstractions, or rings you with a live speech-to-speech phone call paced to your
            understanding to walk you through a concept.
          </Para>

          <Heading>How we built it</Heading>
          <Para>
            The live screen feed runs through a two-pronged approach: Gemini&rsquo;s vision model and
            Zoom&rsquo;s screenshare render analyze the stream of content and your activity. Bayesian
            Knowledge Tracing decides when to intervene. Three learning agents, one per lens, are
            built on fetch.ai&rsquo;s agent tooling, hosted on AgentVerse, and findable on ASI:One, with
            an orchestrator agent handling seamless handoffs between them. Visualizations are generated
            on the fly, and OpenAI&rsquo;s speech-to-speech API powers the &ldquo;incoming call.&rdquo; Plato
            himself is our own art, brought to life with help from Sora.
          </Para>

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
