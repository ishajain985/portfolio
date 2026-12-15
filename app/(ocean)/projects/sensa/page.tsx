import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "SENSA — Isha Jain",
  description: "Co-leading Stanford's social entrepreneurship club SENSA, and designing and launching its Impact Labs bootcamp.",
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

const HIGHLIGHTS = [
  { t: "Impact Night", d: "Our annual flagship event, co-hosted with the Center for Social Innovation at Stanford GSB. Five student social entrepreneurs pitched their ventures, then the room opened up for impact speed dating: tables for areas like education, healthcare and climate where people could find collaborators." },
  { t: "Jacqueline Novogratz", d: "A fireside chat with the founder of Acumen, one of the pioneers of impact investing." },
  { t: "Recruiting and community", d: "Recruitment for every team, a leadership retreat, team dinners, and all-SENSA socials at Treehouse with s'mores." },
  { t: "Future of Work Hackathon", d: "A hackathon for SF Tech Week where students built around the future of work, across two impact areas." },
  { t: "Partnerships", d: "Four ongoing collaborations with external organizations, from consulting projects to co-hosted events." },
  { t: "Impact Labs, year two", d: "A new cohort of five teams took real campus problems from idea to prototype in five weeks, ending in Demo Day." },
  { t: "Problemathon pop-up", d: "A pop-up event from our new Storytelling and Incubator teams to get people thinking about the problems around them." },
];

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

        <div className="max-w-6xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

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
            co-president of Stanford&rsquo;s social entrepreneurship club
          </p>

          <ProjectSkills id="sensa" />

          {/* presidency */}
          <Para>
            The Stanford Social Entrepreneurial Students&rsquo; Association (SENSA) is Stanford&rsquo;s
            social entrepreneurship club. After a year building Impact Labs, I became Co-President with
            Toby for 2026&ndash;2027. Our goal was to redesign SENSA so it felt less like a club and more
            like a community: more creative, more grassroots, and closer to our values. We spent the summer
            interviewing and building a new leadership team, writing a manifesto, and rebranding, and we
            launched three new teams alongside our VIP Speaker Series, Impact Consulting and Impact Labs:
            an <em>Incubator</em> for early-stage projects, <em>Storytelling</em> to communicate social
            issues creatively, and <em>Grassroots</em> to help people organize around what they care about.
          </Para>

          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1rem", color: T, opacity: 0.45, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1.2rem" }}>
            fall 2026
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem", marginBottom: "3.5rem" }}>
            {HIGHLIGHTS.map((h) => (
              <div key={h.t} style={{ borderRadius: 16, border: "1px solid rgba(234,242,255,0.16)", background: "rgba(255,255,255,0.06)", padding: "1.3rem 1.3rem" }}>
                <h2 style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "1.55rem", fontWeight: 400, color: T, lineHeight: 1.15, margin: "0 0 0.6rem" }}>{h.t}</h2>
                <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.88rem", fontWeight: 300, color: T, opacity: 0.8, lineHeight: 1.65, margin: 0 }}>{h.d}</p>
              </div>
            ))}
          </div>

          {/* fall photos */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "0.8rem", maxWidth: 760 }}>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sensa/impact-night-stage.jpg" alt="An a cappella group performing in front of the Impact Night screen at Stanford GSB" style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sensa/impact-night-table.jpg" alt="A table of SENSA 101 brochures, bingo cards and gold decorations for Impact Night" style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }} />
            </div>
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.88rem", color: T, opacity: 0.5, marginBottom: "2rem" }}>
            Impact Night at the GSB: a cappella to open the night, and SENSA 101 guides and bingo cards to help people meet
          </p>
          <figure style={{ margin: "0 0 3.5rem", maxWidth: 760 }}>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/sensa/retreat-film.jpg" alt="Six members of SENSA leadership smiling outdoors among trees, shot on film" style={{ width: "100%", display: "block" }} />
            </div>
            <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.88rem", color: T, opacity: 0.5, marginTop: "0.5rem" }}>
              the leadership retreat, shot on film
            </figcaption>
          </figure>

          <h2 style={{ clear: "both", fontFamily: "var(--font-cormorant), Georgia, serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 300, color: T, margin: "0 0 1.5rem" }}>
            Where it started: Impact Labs
          </h2>

          {/* intro */}
          <FloatFig src="/sensa/impact-labs-logo.jpg" alt="Impact Labs logo" caption="Impact Labs, the initiative we built" side="right" white />
          <Para>
            In 2025, Toby and I designed and launched a new SENSA initiative from scratch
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
            teams through ambiguity, and turn an idea for a program into a living community. This year
            Impact Labs ran again with new leads and a new cohort of five teams, which was the best proof
            that it can live on without us. As Co-President, I hope to keep growing SENSA as a place for
            students to build thoughtful, responsible, and impact-driven ventures.
          </Para>

        </div>

        {/* footer */}
        <div className="max-w-6xl mx-auto px-6 pb-12" style={{ clear: "both", borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
          <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
            ← back to work
          </Link>
        </div>

      </div>
    </>
  );
}
