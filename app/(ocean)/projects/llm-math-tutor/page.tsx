import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Teaching LLMs to Teach — Isha Jain",
  description: "Adaptive test-time compute and a pedagogical verifier to make smaller LLMs better, cheaper math tutors.",
};

const T = "#EAF2FF";
const BG = "#0D6E8C";

const PAPER_LINK = "https://drive.google.com/file/d/1THrsfXSkDlNjMUWweoizqEQCr4gjTQWz/view";

function Figure({ src, alt, caption, max }: { src: string; alt: string; caption: string; max?: number }) {
  return (
    <figure style={{ margin: 0, marginBottom: "3rem", maxWidth: max }}>
      <div style={{ borderRadius: 14, overflow: "hidden", background: "rgba(255,255,255,0.96)", padding: 10 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block", borderRadius: 6 }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.92rem", color: T, opacity: 0.5, marginTop: "0.7rem" }}>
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
      maxWidth: 720, marginBottom: "2.6rem",
    }}>
      {children}
    </p>
  );
}

export default function LLMMathTutorPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(13,110,140,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Software · ML Research
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Software · NLP with Deep Learning
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(2.8rem, 7vw, 5.2rem)",
            fontWeight: 300, color: T, lineHeight: 0.95,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            Teaching LLMs to Teach
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            compute-efficient, pedagogically grounded math tutoring
          </p>

          <ProjectSkills id="cs224n" />

          {/* links */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "3rem" }}>
            <a href={PAPER_LINK} target="_blank" rel="noopener noreferrer" className="me210-link">
              read the paper →
            </a>
            <a href="https://github.com/ishajain985/adaptive_test_time_compute" target="_blank" rel="noopener noreferrer" className="me210-link">
              view the code →
            </a>
          </div>

          <Figure
            src="/cs224n/poster.png"
            alt="Project poster: Adaptive Test-Time Compute for Pedagogically Grounded Reasoning in LLMs"
            caption="our project poster, with teammates Medhya Goel and Jason Chon"
          />

          {/* intro */}
          <Para>
            With two teammates, I worked on making large language models better, cheaper math tutors.
            Our paper, <em>Adaptive Test-Time Compute for Pedagogically Grounded Reasoning in LLMs</em>,
            started from a tension: the models that explain math well are usually too large and expensive
            for widespread educational use. We studied compute-efficient ways to raise the
            <em> pedagogical</em> quality of smaller open-source models.
          </Para>

          {/* setup */}
          <Para>
            We framed it as a teacher&ndash;student setup on the MATH dataset: a stronger model writes an
            explanation, and a weaker &ldquo;student&rdquo; model tries to solve the problem using it. That let us
            measure explanations by whether they actually help someone reach the right answer, not just
            whether the explanation itself is correct. It is a close cousin of knowledge distillation,
            where a stronger model&rsquo;s outputs are used to improve a weaker one, except here we distill for
            explanation quality and downstream learning rather than raw accuracy.
          </Para>

          {/* approach 1 */}
          <Para>
            Our first approach used token-level entropy as a signal of the teacher&rsquo;s uncertainty.
            Instead of spending a fixed compute budget on every problem, we regenerated an explanation only
            when the model looked unsure, allocating test-time compute where it was actually needed.
          </Para>

          <Figure
            src="/cs224n/student-accuracy.png"
            alt="Student accuracy across entropy-gated strategies"
            caption="student accuracy across the entropy-gated strategies"
          />

          <Para>
            Teacher explanations significantly improved student accuracy over a no-explanation baseline,
            and the entropy-gated approach kept improving results while spending compute selectively rather
            than uniformly.
          </Para>

          {/* approach 2 */}
          <Para>
            Our second approach finetuned a <em>verifier</em>: a model that predicts whether an explanation
            will lead to downstream student success, optimizing for pedagogical usefulness rather than just
            answer correctness. This avoided the complex, expensive training setups verifiers usually
            require.
          </Para>

          <Figure
            src="/cs224n/verifier-metrics.png"
            alt="Metrics related to the predictions of the final verifier"
            caption="verifier training curves under different input settings"
          />

          <Figure
            src="/cs224n/verifier-training.png"
            alt="Verifier training curves under different input settings"
            caption="how well the verifier predicts which explanations will actually help"
          />

          <Para>
            The finetuned verifier reached 71.88% test accuracy, substantially outperforming a prompted
            baseline. Together, adaptive compute and pedagogically grounded verification point toward a way
            to get better explanations out of smaller, cheaper models, which is what it would take to make
            good tutoring genuinely accessible.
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
