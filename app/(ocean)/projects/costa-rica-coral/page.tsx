import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Costa Rica Coral Restoration — Isha Jain",
  description: "A Design for Extreme Affordability project building community programs around coral restoration in Uvita, Costa Rica.",
};

const T = "#EAF2FF";
const BG = "#0C7A82";

const VIDEO_EMBED = "https://drive.google.com/file/d/13PpdFMXv5sGBABGY_vX0f0K4rdX_RgWy/preview";
const DECK_LINK = "https://docs.google.com/presentation/d/1lmhD1tl70_D8e_OtcPylreKZYMzLkdwjaDGY_j1Zr8M/edit?usp=sharing";

function Para({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: "clamp(1.1rem, 2vw, 1.35rem)",
      fontWeight: 300, color: T, lineHeight: 1.8,
      maxWidth: 620, marginBottom: "2.4rem",
    }}>
      {children}
    </p>
  );
}

function Figure({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  return (
    <figure style={{ margin: 0, marginBottom: "3rem" }}>
      <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.12)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block" }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.92rem", color: T, opacity: 0.5, marginTop: "0.7rem" }}>
        {caption}
      </figcaption>
    </figure>
  );
}

export default function CostaRicaCoralPage() {
  return (
    <>
      {/* ocean colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(12,122,130,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Design &amp; Impact · d.school
          </span>
        </div>

        <div className="max-w-3xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Design &amp; Impact · Design for Extreme Affordability · Uvita, Costa Rica
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "1.4rem", marginBottom: "0.9rem", flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.96)", borderRadius: 16, padding: "0.7rem 0.9rem", flexShrink: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/costa-rica-coral/pic-top.jpg" alt="Costa Rica Coral Restoration logo" style={{ height: 78, display: "block" }} />
            </div>
            <h1 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(2.3rem, 6vw, 4.4rem)",
              fontWeight: 300, color: T, lineHeight: 0.96,
              letterSpacing: "-0.02em", margin: 0,
            }}>
              Design for Costa Rica Coral Restoration
            </h1>
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            tour guide training and youth programs for coral restoration in Uvita
          </p>

          <ProjectSkills id="dfa" />

          {/* video at the top */}
          <div style={{ marginBottom: "1rem" }}>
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
              our project, in motion
            </p>
          </div>

          {/* deck link */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem", marginBottom: "3.5rem" }}>
            <a href={DECK_LINK} target="_blank" rel="noopener noreferrer" className="me210-link">
              see the full deck →
            </a>
          </div>

          {/* intro */}
          <Para>
            As part of Stanford&rsquo;s Design for Extreme Affordability, I worked with two teammates in
            partnership with Costa Rica Coral Restoration (CRCR) in Uvita to design community-centered
            programs around coral restoration. Our project began with the understanding that reef
            conservation cannot be separated from the people who live closest to the reef. As one
            person told us, &ldquo;Beach is one thing, ocean is another,&rdquo; a reminder that even in a
            coastal community, environmental awareness does not always extend beneath the surface of
            the sea.
          </Para>

          <Figure
            src="/costa-rica-coral/pic-coral.jpg"
            alt="Coral growing in the nursery tanks at the CRCR lab"
            caption="coral growing in the nursery tanks at the CRCR lab"
          />

          <Figure
            src="/costa-rica-coral/pic-research.jpg"
            alt="Teammates mapping insights on a sticky-note wall"
            caption="synthesizing what we heard into themes"
          />

          {/* research */}
          <Para>
            Our team had the opportunity to travel to Uvita, Costa Rica, where we worked directly with
            the CRCR team, local tour guides, women divers, students, educators, and community members.
            Through interviews, site visits, and co-design conversations, we learned that CRCR was
            already deeply rooted in the community, but faced a two-axis challenge: educational outreach
            was often one-off, and local community members had limited structured ways to stay involved
            in the ongoing work of the lab. One quote became central to our project: &ldquo;If we can&rsquo;t get
            community behind us, there is really no point to doing this.&rdquo;
          </Para>

          {/* framing question */}
          <div style={{ borderLeft: "3px solid rgba(234,242,255,0.55)", paddingLeft: "1.5rem", marginBottom: "3rem" }}>
            <p style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(1.3rem, 2.6vw, 1.75rem)",
              fontStyle: "italic", fontWeight: 300, color: T, lineHeight: 1.5, maxWidth: 640, margin: 0,
            }}>
              How can we inspire and advocate for the local community in Uvita, especially young
              people between 16 and 22, to get interested and experienced in coral restoration?
            </p>
          </div>

          {/* brainstorming */}
          <figure style={{ margin: 0, marginBottom: "3rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.12)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/costa-rica-coral/pic-brainstorm.jpg" alt="Brainstorming wall"
                  style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.12)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/costa-rica-coral/pic-concept.jpg" alt="Brainstorming and early concepts"
                  style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
              </div>
            </div>
            <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.92rem", color: T, opacity: 0.5, marginTop: "0.7rem" }}>
              brainstorming
            </figcaption>
          </figure>

          {/* phase 1 */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.96)", borderRadius: "50%", padding: "0.4rem", flexShrink: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/costa-rica-coral/logo-chicas.png" alt="Coral Chicas logo" style={{ height: 64, width: 64, borderRadius: "50%", display: "block", objectFit: "cover" }} />
            </div>
            <h2 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 300, color: T, margin: 0,
            }}>
              Coral Chicas
            </h2>
          </div>
          <Para>
            From this research, we developed a two-phase solution. The first was <em>Coral Chicas</em>, a
            program to train local women divers to become paid coral restoration tour guides at the CRCR
            lab. This created an income-generating opportunity while also spotlighting women divers as
            agents of change: people with lived experience of the ocean, ties to the local community, and
            the ability to make coral restoration feel personal. We prototyped training materials, tour
            scripts, station maps, shadowing sequences, and &ldquo;Fact, Fun, You&rdquo; cards to help guides balance
            required scientific content with their own stories and personalities.
          </Para>

          <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.12)", marginBottom: "3rem" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/costa-rica-coral/pic-divers.jpg" alt="Divers at the project showcase"
              style={{ width: "100%", display: "block" }} />
          </div>

          {/* phase 2 */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.96)", borderRadius: "50%", padding: "0.4rem", flexShrink: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/costa-rica-coral/logo.png" alt="Coral Tico Club logo" style={{ height: 64, width: 64, borderRadius: "50%", display: "block", objectFit: "cover" }} />
            </div>
            <h2 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 300, color: T, margin: 0,
            }}>
              Coral Tico Club
            </h2>
          </div>
          <Para>
            The second phase was <em>Coral Tico Club</em>, a youth program designed to give local teenagers
            repeated, hands-on ways to engage with coral restoration. Instead of a one-time workshop, the
            club included activities like coral monitoring, water testing, science folders, progress
            tracking, and reflection materials. In testing, students expressed strong interest in learning
            about coral identification, coral cutting, coral cultivation, water monitoring, and ocean
            education. We also developed the idea of <em>Coral Ambassadors</em>: young leaders who could help
            organize sessions, communicate with scientists, and represent the club within the community.
          </Para>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "3rem" }}>
            <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.12)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/costa-rica-coral/pic-ideas.jpg" alt="Concept ideas aligned with the point of view"
                style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.12)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/costa-rica-coral/pic-exhibit.jpg" alt="An immersive ocean-education exhibit we built"
                style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
            </div>
          </div>

          {/* reflection */}
          <Para>
            I worked across need-finding, field research, synthesis, program design, curriculum
            development, prototyping, and implementation planning. The project taught me that the most
            meaningful design solutions are often not standalone products, but systems created in
            collaboration with community.
          </Para>

          {/* closing team photo */}
          <Figure
            src="/costa-rica-coral/pic-team.jpg"
            alt="The project team"
            caption="the team"
          />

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
