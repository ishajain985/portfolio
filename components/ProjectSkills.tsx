import { projects } from "@/data/projects";

// Unified dates + skill pills for a project detail page. Reads straight from the
// shared data so every page formats the same way. Pass dark for light backgrounds.
export default function ProjectSkills({ id, dark = false }: { id: string; dark?: boolean }) {
  const p = projects.find((x) => x.id === id);
  if (!p) return null;

  const text = dark ? "#3A2A03" : "#EAF2FF";
  const border = dark ? "rgba(58,42,3,0.25)" : "rgba(234,242,255,0.22)";

  return (
    <div style={{ marginBottom: "3rem" }}>
      <p style={{
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        fontSize: "0.74rem", color: text, opacity: 0.55,
        letterSpacing: "0.04em", marginBottom: "0.9rem",
      }}>
        {p.dates}
      </p>
      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
        {p.skills.map((s) => (
          <span key={s} style={{
            fontFamily: "var(--font-inter), system-ui, sans-serif",
            fontSize: "0.7rem", color: text, opacity: 0.78,
            letterSpacing: "0.03em", padding: "0.32rem 0.85rem",
            borderRadius: 100, border: `1px solid ${border}`,
          }}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}
