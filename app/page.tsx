import Nav from "@/components/Nav";
import StarField from "@/components/StarField";
import FloatingCreatures from "@/components/FloatingCreatures";
import FloatingPhotos from "@/components/FloatingPhotos";
import HeroBubbles from "@/components/HeroBubbles";

export default function Home() {
  return (
    <>
      <StarField count={80} />
      <FloatingCreatures />
      <FloatingPhotos mode="cross" zIndex={1} opacity={0.82} />
      <Nav />

      {/* ── Hero — floating bubble intro ── */}
      <section
        className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6"
        style={{ paddingTop: "80px", paddingBottom: "60px" }}
      >
        {/* subtle glow */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(100,180,255,0.07) 0%, transparent 70%)",
        }}/>
        <HeroBubbles />

        {/* scroll thread */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float" style={{ opacity:0.2 }}>
          <div style={{ width:"1px", height:"52px", background:"linear-gradient(to bottom, transparent, #EAF2FF)" }}/>
        </div>
      </section>

      {/* ── Poetry interlude ── */}
      <section className="relative z-10 max-w-md mx-auto px-6 py-16 text-center">
        <p style={{
          fontFamily:"var(--font-caveat), cursive",
          fontSize:"1.3rem",
          color:"#EAF2FF",
          opacity:0.5,
          lineHeight:1.7,
          fontStyle:"italic",
        }}>
          "What are you scared about?<br/>
          Look, your cells are creating music."
        </p>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="relative z-10 max-w-md mx-auto px-6 py-24 text-center">
        <h2 style={{
          fontFamily:"var(--font-caveat), cursive",
          fontSize:"clamp(2.2rem,5vw,3.2rem)",
          fontWeight:400, color:"#EAF2FF", marginBottom:"1.8rem",
        }}>
          Reach out!
        </h2>
        <div style={{ display:"flex", flexWrap:"wrap", gap:"0.75rem", justifyContent:"center" }}>
          {[
            { label:"ishajain@stanford.edu", href:"mailto:ishajain@stanford.edu" },
            { label:"LinkedIn", href:"https://www.linkedin.com/in/ishajainn/" },
            { label:"GitHub",   href:"https://github.com/ishajain985" },
          ].map(({ label, href }) => (
            <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              style={{
                display:"inline-block", padding:"0.6rem 1.6rem",
                borderRadius:"100px", border:"1.5px solid rgba(234,242,255,0.28)",
                color:"#EAF2FF", fontFamily:"var(--font-inter)",
                fontSize:"0.8rem", letterSpacing:"0.05em", textDecoration:"none",
              }}>
              {label}
            </a>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 text-center py-8"
        style={{ borderTop:"1px solid rgba(234,242,255,0.08)" }}>
        <p style={{
          fontFamily:"var(--font-inter)", fontSize:"0.7rem",
          color:"#EAF2FF", opacity:0.25,
          letterSpacing:"0.12em", textTransform:"uppercase",
        }}>
          Isha Jain · made with curiosity
        </p>
      </footer>
    </>
  );
}
