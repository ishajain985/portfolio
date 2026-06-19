import Link from "next/link";
import ProjectSkills from "@/components/ProjectSkills";

export const metadata = {
  title: "XR Microscope — Isha Jain",
  description: "A low-cost, fully 3D-printed extended reality microscope connected to an interactive Unity iOS app, built at Stanford's CHARM Lab.",
};

const T = "#EAF2FF";
const BG = "#7B2D8E";

const DECK_EMBED = "https://docs.google.com/presentation/d/1-h3v8wXEC8Dm4J8ChlFhmhGD2KCmRUJI1O8rgYl7hWY/embed?start=false&loop=false";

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

// Small floated image so the writeup text wraps around it.
function FloatFig({ src, alt, caption, side }: { src: string; alt: string; caption: string; side: "left" | "right" }) {
  return (
    <figure style={{
      float: side,
      width: "clamp(150px, 33%, 230px)",
      margin: side === "left" ? "0.3rem 1.5rem 0.8rem 0" : "0.3rem 0 0.8rem 1.5rem",
    }}>
      <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} style={{ width: "100%", display: "block" }} />
      </div>
      <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.82rem", color: T, opacity: 0.5, marginTop: "0.4rem", lineHeight: 1.3 }}>
        {caption}
      </figcaption>
    </figure>
  );
}

export default function XRMicroscopePage() {
  return (
    <>
      {/* vibrant colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(123,45,142,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Hardware · Software · CHARM Lab
          </span>
        </div>

        <div className="max-w-3xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Hardware · Software · Stanford CHARM Lab
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 300, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            XR Microscope
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "2.5rem" }}>
            augmented reality for low-cost education
          </p>

          <ProjectSkills id="xr-sw" />

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "3rem" }}>
            <a href="https://github.com/ishajain985/Microscope" target="_blank" rel="noopener noreferrer" className="me210-link">microscope code →</a>
            <a href="https://github.com/ishajain985/Esp32_controls_Microscope" target="_blank" rel="noopener noreferrer" className="me210-link">ESP32 controls code →</a>
          </div>

          {/* embedded deck */}
          <div style={{ marginBottom: "3.5rem" }}>
            <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/9", background: "rgba(0,0,0,0.3)", border: "1px solid rgba(234,242,255,0.12)" }}>
              <iframe
                src={DECK_EMBED}
                width="100%"
                height="100%"
                allowFullScreen
                style={{ border: "none", display: "block", width: "100%", height: "100%" }}
              />
            </div>
            <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.9rem", color: T, opacity: 0.45, marginTop: "0.6rem" }}>
              the full project deck
            </p>
          </div>

          {/* intro */}
          <FloatFig src="/xr-microscope/assembled.jpg" alt="The assembled 3D-printed microscope" caption="the assembled prototype" side="right" />
          <Para>
            At Stanford&rsquo;s CHARM Lab, I designed and fabricated an extended reality microscope: a
            low-cost, fully 3D-printed physical microscope connected to an interactive Unity iOS app.
            The goal was to make microscopy education more tangible and accessible by letting students
            physically manipulate microscope controls while receiving guided digital feedback,
            tutorials, and interactive learning activities.
          </Para>

          {/* mechanical */}
          <FloatFig src="/xr-microscope/cad-mechanism.jpg" alt="Fusion 360 sketch of the gear mechanism" caption="working out gear ratios in Fusion 360" side="left" />
          <Para>
            I designed and fabricated the entire microscope in Fusion 360, marking my first time ever
            using 3D printing. The mechanical design translated the familiar controls of a real
            microscope into a low-cost educational prototype: an XY translation stage for moving the
            slide horizontally and vertically, a focusing mechanism for adjusting the objective&rsquo;s
            position, and a ball detent click mechanism for switching between magnification levels using
            colored acrylic lenses. Through repeated CAD and print iterations, I learned how small
            design details, like tolerances, friction, alignment, gear ratios, part thickness, and
            assembly order, determine whether a prototype feels intuitive, sturdy, and usable.
          </Para>

          {/* small print grid */}
          <div style={{ clear: "both", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "2.6rem", maxWidth: 540 }}>
            <figure style={{ margin: 0 }}>
              <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/xr-microscope/design-cad.jpg" alt="Notebook sketches next to the CAD model" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
              </div>
              <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.82rem", color: T, opacity: 0.5, marginTop: "0.4rem" }}>
                sketching ideas alongside the CAD
              </figcaption>
            </figure>
            <figure style={{ margin: 0 }}>
              <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/xr-microscope/slicing.jpg" alt="Slicing a part for 3D printing" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
              </div>
              <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.82rem", color: T, opacity: 0.5, marginTop: "0.4rem" }}>
                slicing parts to print
              </figcaption>
            </figure>
          </div>

          {/* electronics */}
          <FloatFig src="/xr-microscope/prototyping.jpg" alt="The microscope body with ESP32 and breadboard wiring" caption="the embedded electronics" side="right" />
          <Para>
            To connect the physical microscope to the app, I integrated an ESP32 microcontroller with
            potentiometers and rotary encoders embedded into the microscope controls. These sensors
            tracked user interactions such as stage movement, coarse and fine focus, aperture
            adjustment, and magnification changes. I programmed the ESP32 in Arduino-flavored C/C++ and
            used Bluetooth Low Energy to stream live control values into Unity, allowing the app to
            respond in real time as students manipulated the microscope.
          </Para>

          {/* unity */}
          <FloatFig src="/xr-microscope/electronics.jpg" alt="Bench testing the electronics over Bluetooth" caption="bench testing the BLE link" side="left" />
          <Para>
            In Unity, I built interactive educational features including a microscope-use tutorial,
            real-time control feedback, reticle calibration and measurement, a mitosis progression
            slider, and an identification activity for finding structures in microscope images. I also
            integrated computer vision features using ArUco markers and image processing to help connect
            the physical microscope state to the digital learning experience.
          </Para>

          {/* small build grid */}
          <div style={{ clear: "both", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem", marginBottom: "2.6rem", maxWidth: 540 }}>
            <figure style={{ margin: 0 }}>
              <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/xr-microscope/printed-parts.jpg" alt="Freshly printed microscope parts" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
              </div>
              <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.82rem", color: T, opacity: 0.5, marginTop: "0.4rem" }}>
                printed parts, fresh off the bed
              </figcaption>
            </figure>
            <figure style={{ margin: 0 }}>
              <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/xr-microscope/assembly.jpg" alt="Assembling the printed microscope body" style={{ width: "100%", aspectRatio: "4/3", objectFit: "cover", display: "block" }} />
              </div>
              <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.82rem", color: T, opacity: 0.5, marginTop: "0.4rem" }}>
                coming together
              </figcaption>
            </figure>
          </div>

          {/* educators */}
          <FloatFig src="/xr-microscope/showcase.jpg" alt="Presenting the microscope at the final showcase" caption="presenting at the final showcase" side="right" />
          <Para>
            A major part of the summer was working with educators to understand how the microscope could
            function not just as a prototype, but as a learning tool. The system is now being tested in
            schools as a low-cost way to teach microscopy concepts, scientific observation, and
            measurement. This made the project especially meaningful to me: the technical decisions were
            always tied to questions of access, classroom usability, and how students actually learn
            through hands-on exploration.
          </Para>

          {/* learning */}
          <Para>
            Because this was my first time working with 3D printing, Unity, Arduino, ESP32 development,
            and Bluetooth communication, the project became an intensive lesson in learning by building.
            I debugged across mechanical tolerances, sensor noise, rotary encoder readings, BLE
            communication, iOS deployment, and user interaction design. By the end, I had built a working
            hardware-software educational tool and gained a much deeper appreciation for tangible
            interfaces: when students can turn a knob, move a slide, change magnification, and immediately
            see the effect, scientific tools become less abstract and more magical.
          </Para>

          {/* poster */}
          <figure style={{ clear: "both", margin: "0 0 2.6rem", maxWidth: 600 }}>
            <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(234,242,255,0.14)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/xr-microscope/overview.jpg" alt="Research poster summarizing the XR microscope project" style={{ width: "100%", display: "block" }} />
            </div>
            <figcaption style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "0.88rem", color: T, opacity: 0.5, marginTop: "0.5rem" }}>
              the project at a glance
            </figcaption>
          </figure>

          <Para>
            The XR microscope deepened my interest in frugal science and educational technology: building
            low-cost tools that let more people physically explore and understand the world.
          </Para>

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
