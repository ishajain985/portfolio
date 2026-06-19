import Link from "next/link";

export const metadata = {
  title: "Poetry — Isha Jain",
  description: "Poems about science, wonder, and being alive.",
};

const T = "#EAF2FF";
const BG = "#34306B";

const DOC_LINK = "https://docs.google.com/document/d/1w-hYXAwBvjkYpfky8dU6epkKVGZSjBIaFScLRBHTJEs/edit?usp=sharing";

const SEASHELL = `My mother is a seashell
Whispering stories into my ear
of sun tickled hope
I can hear waves crashing clutching her
seafoam twisting as she tells
me I can be
whoever
I want to be

Sometimes
i get scared I don't know who I am
bright coral-spotted salty tears rushing
But she reminds me everytime
I bring my ear closer
and

somewhere
                    far away
the tides
      subside.`;

const QUOTES = [
  {
    text: "Everyone must leave something behind when he dies, my grandfather said. A child or a book or a painting or a house or a wall built or a pair of shoes made. Or a garden planted. Something your hand touched some way so your soul has somewhere to go when you die, and when people look at that tree or that flower you planted, you're there. It doesn't matter what you do, he said, so long as you change something from the way it was before you touched it into something that's like you after you take your hands away. The difference between the man who just cuts lawns and a real gardener is in the touching, he said. The lawn-cutter might just as well not have been there at all; the gardener will be there a lifetime.",
    by: "Ray Bradbury, Fahrenheit 451",
  },
  {
    text: "Every portrait that is painted with feeling is a portrait of the artist, not of the sitter.",
    by: "Oscar Wilde, The Picture of Dorian Gray (1890)",
  },
  {
    text: "We could never have loved the earth so well if we had had no childhood in it, if it were not the earth where the same flowers come up again every spring that we used to gather with our tiny fingers as we sat lisping to ourselves on the grass, the same hips and haws on the autumn hedgerows, the same redbreasts that we used to call 'God's birds' because they did no harm to the precious crops. What novelty is worth that sweet monotony where everything is known and loved because it is known?",
    by: "George Eliot, The Mill on the Floss",
  },
];

export default function PoetryPage() {
  return (
    <>
      {/* twilight colour wash sits behind the swimming fish */}
      <div aria-hidden style={{ position: "fixed", inset: 0, background: BG, opacity: 0.92, zIndex: 0 }} />
      <div style={{ minHeight: "100vh", color: T, position: "relative", zIndex: 2 }}>

        {/* nav */}
        <div className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center"
          style={{ background: "rgba(52,48,107,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(234,242,255,0.1)" }}>
          <Link href="/" style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", color: T, opacity: 0.5, textDecoration: "none" }}>
            ← Isha Jain
          </Link>
          <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Creative · Writing
          </span>
        </div>

        <div className="max-w-2xl mx-auto px-6" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

          {/* header */}
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.68rem", color: T, opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: "0.8rem" }}>
            Creative · Writing
          </p>
          <h1 style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 300, color: T, lineHeight: 0.92,
            letterSpacing: "-0.02em", marginBottom: "0.8rem",
          }}>
            Poetry
          </h1>
          <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem", color: T, opacity: 0.6, marginBottom: "3.5rem" }}>
            poems about science, wonder, and being alive
          </p>

          {/* opening snippet */}
          <p style={{
            fontFamily: "var(--font-caveat), cursive",
            fontSize: "clamp(1.8rem, 5vw, 2.8rem)",
            color: T, opacity: 0.92, lineHeight: 1.35, marginBottom: "4rem",
          }}>
            What are you scared about?<br />
            Look, your cells are creating music.
          </p>

          {/* featured poem */}
          <h2 style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.6rem", color: T, opacity: 0.85, marginBottom: "1.2rem" }}>
            Trying to say I love you
          </h2>
          <div style={{
            fontFamily: "var(--font-caveat), cursive",
            fontSize: "clamp(1.3rem, 3vw, 1.7rem)",
            color: T, opacity: 0.82, lineHeight: 1.7,
            whiteSpace: "pre-wrap", marginBottom: "2.5rem",
          }}>
            {SEASHELL}
          </div>

          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginBottom: "4.5rem" }}>
            <a href={DOC_LINK} target="_blank" rel="noopener noreferrer" className="me210-link">
              read more poems →
            </a>
          </div>

          {/* quotes I keep coming back to */}
          <p style={{
            fontFamily: "var(--font-caveat), cursive", fontSize: "1.3rem",
            color: T, opacity: 0.5, marginBottom: "2rem",
          }}>
            words I keep coming back to
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {QUOTES.map((q) => (
              <blockquote key={q.by} style={{
                margin: 0, borderLeft: "2px solid rgba(234,242,255,0.2)", paddingLeft: "1.5rem",
              }}>
                <p style={{
                  fontFamily: "var(--font-cormorant), Georgia, serif",
                  fontSize: "clamp(1.05rem, 2vw, 1.25rem)", fontStyle: "italic",
                  fontWeight: 300, color: T, opacity: 0.85, lineHeight: 1.7, marginBottom: "0.7rem",
                }}>
                  &ldquo;{q.text}&rdquo;
                </p>
                <footer style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1.05rem", color: T, opacity: 0.55 }}>
                  {q.by}
                </footer>
              </blockquote>
            ))}
          </div>

        </div>

        {/* footer */}
        <div className="max-w-2xl mx-auto px-6 pb-12" style={{ borderTop: "1px solid rgba(234,242,255,0.08)", paddingTop: "2rem" }}>
          <Link href="/work" style={{ fontFamily: "var(--font-inter)", fontSize: "0.8rem", color: T, opacity: 0.4, textDecoration: "none" }}>
            ← back to work
          </Link>
        </div>

      </div>
    </>
  );
}
