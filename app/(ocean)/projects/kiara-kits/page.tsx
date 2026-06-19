import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "Kiara Kits — Isha Jain",
  description: "A low-cost STEM education project that teaches children science through making, storytelling, and play.",
};

const T = "#EAF2FF";
const BG = "#B83280";

const KIT_VIDEO = "https://drive.google.com/file/d/1JfvG2Uh88BaGyomL7e4plOdoByj7f8BI/preview";
const TEDX_EMBED = "https://www.youtube.com/embed/8Hr5Ix5ruzM";
const BOOKLET_EMBED = "https://drive.google.com/file/d/16bfymfWRHd58T-MA64LYHZikVRQIy8Oc/preview";
const PAPER_LINK = "https://drive.google.com/file/d/1J6dXxTfG4ByCYhpOizcM65GGXUqL-dtZ/view";

function Para({ children, lead = false }: { children: React.ReactNode; lead?: boolean }) {
  return (
    <p style={{
      fontFamily: "var(--font-cormorant), Georgia, serif",
      fontSize: lead ? "clamp(1.3rem, 3vw, 1.8rem)" : "clamp(1.1rem, 2vw, 1.35rem)",
      fontWeight: 300, color: T, lineHeight: lead ? 1.5 : 1.8,
      opacity: lead ? 0.95 : 0.9,
      marginBottom: "2.2rem",
    }}>
      {children}
    </p>
  );
}

function FloatFig({ src, alt, caption, side, white = false }: { src: string; alt: string; caption: string; side: "left" | "right"; white?: boolean }) {
  return (
    <figure style={{
      float: side,
      width: "clamp(150px, 34%, 240px)",
      margin: side === "left" ? "0.3rem 1.5rem 0.8rem 0" : "0.3rem 0 0.8rem 1.5rem",
    }}>
      <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)", background: white ? "rgba(255,255,255,0.96)" : "transparent", padding: white ? 8 : 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block", borderRadius: white ? 6 : 0 }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.82rem", color: T, opacity: 0.55, marginTop: "0.4rem", lineHeight: 1.3 }}>
        {caption}
      </figcaption>
    </figure>
  );
}

function VideoEmbed({ src, caption }: { src: string; caption: string }) {
  return (
    <div style={{ clear: "both", marginBottom: "3rem" }}>
      <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/9", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(234,242,255,0.12)" }}>
        <iframe src={src} width="100%" height="100%" allow="autoplay" allowFullScreen style={{ border: "none", display: "block", width: "100%", height: "100%" }} />
      </div>
      <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.5, marginTop: "0.6rem" }}>{caption}</p>
    </div>
  );
}

export default function KiaraKitsPage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(184,50,128,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Design &amp; Impact · STEM Education
          </span>
        </div>

        <div className="max-w-5xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Design &amp; Impact · STEM Education · Storytelling
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "1.2rem", marginBottom: "0.8rem", flexWrap: "wrap" }}>
            <div style={{ background: "rgba(255,255,255,0.96)", borderRadius: 14, padding: "0.5rem 0.7rem", flexShrink: 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/logo.png" alt="Kiara Kits logo" style={{ height: 50, display: "block" }} />
            </div>
            <h1 style={{
              fontFamily: "var(--font-cormorant), Georgia, serif",
              fontSize: "clamp(3rem, 8vw, 6rem)",
              fontWeight: 300, color: T, lineHeight: 0.92,
              letterSpacing: "-0.02em", margin: 0,
            }}>
              Kiara Kits
            </h1>
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            hands-on STEM kits that get young girls building
          </p>

          <ProjectSkills id="kiara" />

          <Para lead>Kiara Kits began long before it had a name.</Para>

          {/* Happy School */}
          <Para>
            In 2019, I started volunteering at Happy School in Gurugram, where I taught weekly science
            and theatre classes to children from underserved communities. What began as a small teaching
            commitment became one of the most formative experiences of my life. I saw how curious
            children became when science was physical and playful, when they could build something, act
            out an idea, tell a story, or use everyday objects to understand how things worked.
          </Para>

          {/* theatre + research + tedx */}
          <Para>
            Alongside science lessons, I also taught theatre and directed student performances. Theatre
            changed the energy of the classroom. It gave students permission to speak loudly, move
            around, pretend, ask strange questions, and explain ideas in their own words. It helped me
            understand that learning is not only about information, but also about confidence, expression,
            and ownership. These experiences eventually led me to publish research on STEM pedagogy
            through theatre and art, exploring how creative practices can make science education more
            participatory and accessible. I also gave a TEDx talk reflecting on my journey with teaching
            and the role of creativity in learning.
          </Para>

          {/* theatre + science, early teaching days */}
          <figure style={{ margin: "0 auto 2.2rem", maxWidth: 440 }}>
            <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/theatre.png" alt="Combining theatre and science in early teaching" style={{ width: "100%", display: "block" }} />
            </div>
            <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.55, marginTop: "0.5rem", textAlign: "center" }}>
              combining theatre and science in my early teaching days
            </figcaption>
          </figure>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1rem" }}>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/picA.jpg" alt="From my early teaching days" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/picB.jpg" alt="From my early teaching days" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
            </div>
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.88rem", color: T, opacity: 0.55, marginBottom: "2.6rem" }}>
            teaching science and theatre at Happy School
          </p>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
            <a href={PAPER_LINK} target="_blank" rel="noopener noreferrer" className="me210-link">
              read the research paper →
            </a>
          </div>
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.74rem", color: T, opacity: 0.5, letterSpacing: "0.02em", marginTop: "-1.8rem", marginBottom: "2.5rem" }}>
            Published in Teacher Education and Curriculum Studies, Science Publishing Group.
          </p>

          <VideoEmbed src={TEDX_EMBED} caption="my TEDx talk on creativity and learning" />

          {/* Kiara Kits is born */}
          <FloatFig src="/kiara-kits/ideation.jpg" alt="Early ideation for Kiara Kits" caption="early ideation for Kiara Kits" side="left" />
          <FloatFig src="/kiara-kits/characters.jpg" alt="Kiara, her dog Dosa, and the cast of characters" caption="Kiara, her dog Dosa, and friends" side="right" white />
          <Para>
            In 2021, these experiences grew into Kiara Kits, a low-cost STEM education project designed
            to help children learn science through making, storytelling, and play. The kits are built
            from trash, recycled, and easily available materials, so that science learning does not
            depend on expensive labs or equipment. Each kit follows Kiara, a young girl inventor, and her
            dog Dosa through comic-book stories that introduce scientific ideas in a way that feels
            playful and relatable. I wanted Kiara to be a woman role model in STEM: curious, inventive,
            and accessible to children who may not often see girls represented as scientists, engineers,
            or makers.
          </Para>

          {/* first kit + growth */}
          <FloatFig src="/kiara-kits/kit-box.jpg" alt="The Kiara Kits box" caption="a kit built from recycled, everyday materials" side="left" />
          <Para>
            The first kit I created was <em>Musical Machines</em>, which helped children explore sound,
            motion, and engineering using simple materials. Since then, Kiara Kits has grown into a larger
            hands-on learning project, combining comics, classroom activities, and making-based lessons.
            The goal was never just to teach scientific facts. I wanted children to ask questions, make
            mistakes, repair things, tell stories, and build confidence through their own hands.
          </Para>

          <div style={{ clear: "both", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "1rem" }}>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/musical1.jpg" alt="The Musical Machines kit" style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/musical2.jpg" alt="The Musical Machines kit" style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", display: "block" }} />
            </div>
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.88rem", color: T, opacity: 0.55, marginBottom: "2.8rem" }}>
            Musical Machines, the first kit
          </p>

          {/* summer 2024 co-creation */}
          <Para>
            In the summer of 2024, I returned to the classroom and conducted more than 30 lessons with
            one class to co-create a new version of Kiara Kits. This version focused on simple machines,
            biomimicry, and photosynthesis. Instead of designing only for the students, I designed with
            them. I observed what made them excited, where they got stuck, what stories they created
            around the materials, and what kinds of instructions helped them build independently. Their
            feedback shaped the activities, structure, and tone of the new kit.
          </Para>

          <VideoEmbed src={KIT_VIDEO} caption="Kiara Kits in the classroom" />

          {/* student work grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8rem", marginBottom: "1.2rem" }}>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/student-build.jpg" alt="A student's build from recycled materials" style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/student-drawing.jpg" alt="A student's labelled science drawing" style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.16)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/kiara-kits/making.jpg" alt="A student building during a lesson" style={{ width: "100%", aspectRatio: "3/4", objectFit: "cover", display: "block" }} />
            </div>
          </div>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.88rem", color: T, opacity: 0.55, marginBottom: "2.8rem" }}>
            student work and making, from the co-creation sessions
          </p>

          {/* redesign + teacher booklet */}
          <FloatFig src="/kiara-kits/teacher-dehradun.jpg" alt="Teacher training in Dehradun" caption="teacher training in Dehradun" side="left" />
          <FloatFig src="/kiara-kits/comic-cover.jpg" alt="Kiara and the Nature Machines comic cover" caption="the redesigned comic, Kiara and the Nature Machines" side="right" />
          <Para>
            That summer, I also collaborated with illustrator Vaishali Soni to redesign the comic book and
            visual identity of Kiara Kits, making the world of Kiara and Dosa more playful, expressive, and
            child-centered. Alongside the student-facing kit, I created a teacher booklet with 30
            curriculum-aligned lessons, designed to help teachers bring hands-on STEM into their classrooms
            using accessible materials. The booklet made Kiara Kits easier to implement beyond my own
            teaching, giving teachers a structured way to connect making, storytelling, and science
            concepts over time.
          </Para>

          {/* booklet embed */}
          <div style={{ clear: "both", marginBottom: "3rem" }}>
            <div style={{ borderRadius: 14, overflow: "hidden", aspectRatio: "4/3", maxWidth: 560, margin: "0 auto", background: "rgba(0,0,0,0.25)", border: "1px solid rgba(234,242,255,0.12)" }}>
              <iframe src={BOOKLET_EMBED} width="100%" height="100%" allowFullScreen style={{ border: "none", display: "block", width: "100%", height: "100%" }} />
            </div>
            <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.5, marginTop: "0.6rem", textAlign: "center" }}>
              the latest comic booklet
            </p>
          </div>

          {/* closing */}
          <FloatFig src="/kiara-kits/students.jpg" alt="Students in class with their builds" caption="curious scientists, with materials they can touch" side="left" />
          <Para>
            Kiara Kits is one of the projects I am most proud of because it brings together so many parts
            of me: teaching, science, theatre, writing, making, and a belief that children deserve learning
            experiences that feel joyful and rigorous at the same time. Through Kiara Kits, I have learned
            that children do not need expensive labs to become curious scientists. They need materials they
            can touch, stories they can enter, role models they can see themselves in, and the confidence to
            build something themselves.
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
