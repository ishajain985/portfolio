import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Spectral Labs — Isha Jain",
  description: "Summer 2026 ML research internship at a startup building AI for mechanical engineering design.",
};

const T = "#EAF2FF";
const BG = "#1F6FB0";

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

const THREADS = [
  {
    n: "01",
    title: "Engineering drawings",
    body: "I worked on a pipeline that turns 3D CAD models into 2D engineering drawings. My part was making the output look like something an engineer would draw: choosing the right views, getting rid of duplicates, and making sure features like holes, hole patterns and countersinks get dimensioned on purpose rather than at random.",
  },
  {
    n: "02",
    title: "3D representation learning",
    body: "For my own research project, I studied what pretrained 3D point cloud encoders actually understand about mechanical parts. I converted CAD models into point clouds, then used probes to test whether properties like volume, surface normals and surface type could be read out of the embeddings.",
  },
  {
    n: "03",
    title: "Assembly validation",
    body: "I built tools to check whether CAD assemblies make physical sense. That meant turning the mates between parts into a system of constraints and using linear algebra to work out how each part is free to move, then catching parts that are floating or can escape.",
  },
];

const LESSONS = [
  "A lot of machine learning is data and interpretability work: figuring out what a model's latent space means, and whether the data you feed it is right.",
  "My mechanical engineering intuition turned out to be useful in ML. Thinking about degrees of freedom and how parts fit together made me better at the software.",
  "Testing the tools you build matters as much as building them, the same way you would test a bridge before trusting it.",
  "I helped start a research paper reading group with the other interns, which ended up being one of my favourite parts of the summer.",
];

export default function SpectralLabsPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(31,111,176,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Software · ML Research
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Software · Machine Learning
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 300, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            Spectral Labs
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            ML research intern, AI for mechanical design
          </p>

          <ProjectSkills id="spectral" />

          <Para>
            This summer I was an ML research intern at Spectral Labs in San Francisco, a startup building
            AI for mechanical engineering design. I worked across the stack, from generating training data
            to research on 3D geometry to tools that check a model&rsquo;s output.
          </Para>

          {/* NDA note */}
          <div style={{
            borderRadius: 14, border: "1.5px dashed rgba(234,242,255,0.3)",
            padding: "1rem 1.3rem", marginBottom: "3rem", maxWidth: 620,
          }}>
            <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.15rem", color: T, opacity: 0.75, margin: 0, lineHeight: 1.4 }}>
              This work is under NDA, so I&rsquo;m keeping it high-level here. I&rsquo;m happy to talk
              about what I can in person!
            </p>
          </div>

          {/* three threads */}
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1rem", color: T, opacity: 0.45, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.2rem" }}>
            what I worked on
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem", marginBottom: "3.5rem" }}>
            {THREADS.map((t) => (
              <div key={t.n} style={{
                borderRadius: 16, border: "1px solid rgba(234,242,255,0.16)",
                background: "rgba(255,255,255,0.05)", padding: "1.5rem 1.4rem",
              }}>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.7rem", color: T, opacity: 0.4, letterSpacing: "0.14em", margin: "0 0 0.6rem" }}>
                  {t.n}
                </p>
                <h2 style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "1.7rem", fontWeight: 400, color: T, lineHeight: 1.1, margin: "0 0 0.8rem" }}>
                  {t.title}
                </h2>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.9rem", fontWeight: 300, color: T, opacity: 0.78, lineHeight: 1.7, margin: 0 }}>
                  {t.body}
                </p>
              </div>
            ))}
          </div>

          {/* lessons */}
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1rem", color: T, opacity: 0.45, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.2rem" }}>
            what I took away
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 1rem", maxWidth: 720 }}>
            {LESSONS.map((l) => (
              <li key={l} style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: "clamp(1.05rem, 1.8vw, 1.25rem)", fontWeight: 300,
                color: T, lineHeight: 1.7, marginBottom: "1.1rem",
                paddingLeft: "1.4rem", position: "relative",
              }}>
                <span aria-hidden style={{ position: "absolute", left: 0, opacity: 0.5 }}>~</span>
                {l}
              </li>
            ))}
          </ul>

        </div>

        {/* footer */}
        <div className="max-w-6xl mx-auto px-6 pb-12" style={{ borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
          <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
            ← back to work
          </Link>
        </div>

      </div>
    </>
  );
}
