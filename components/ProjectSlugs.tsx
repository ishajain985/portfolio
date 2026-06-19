"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { projects, Category, categoryLabels } from "@/data/projects";
import { SlugByIndex } from "@/components/SlugIllustrations";

const T = "#EAF2FF";

// ── Tile ─────────────────────────────────────────────────────

const OFFSETS = [0,-12,9,-16,7,-5,13,-9,5,-7,15,-11,11,-3,-14,8,-10,14,3,-8];

function SlugTile({ project, slugIndex, globalIdx }: {
  project: typeof projects[0];
  slugIndex: number;
  globalIdx: number;
}) {
  const yOff = OFFSETS[globalIdx % OFFSETS.length];

  const inner = (
    <motion.div
      className="flex flex-col items-center gap-1 cursor-pointer"
      style={{ marginTop: yOff }}
      whileHover={{ scale: 1.15, y: -10 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300, damping: 16 }}
    >
      <SlugByIndex index={slugIndex} w={130} />
      <p style={{
        fontFamily: "var(--font-caveat), cursive",
        fontSize:   "1.05rem",
        color:       T,
        textAlign:  "center",
        maxWidth:   "150px",
        lineHeight: 1.15,
        marginTop:  "0.2rem",
      }}>
        {project.title}
      </p>
      <p style={{
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        fontSize:   "0.66rem",
        color:       T,
        opacity:     0.62,
        textAlign:  "center",
        lineHeight: 1.35,
        maxWidth:   "150px",
      }}>
        {project.tagline}
      </p>
      <p style={{
        fontFamily: "var(--font-inter), system-ui, sans-serif",
        fontSize:   "0.6rem",
        color:       T,
        opacity:     0.4,
        textAlign:  "center",
        letterSpacing: "0.03em",
        maxWidth:   "150px",
      }}>
        {project.dates}
      </p>
    </motion.div>
  );

  return project.slug
    ? <Link href={`/projects/${project.slug}`}>{inner}</Link>
    : inner;
}

// ── Section ──────────────────────────────────────────────────

const ORDER: Category[] = ["hardware", "software", "design-impact", "creative"];

export default function ProjectSlugs() {
  const grouped = ORDER.map(cat => ({
    cat,
    items: projects
      .filter(p => p.category === cat)
      .sort((a, b) => b.sortDate - a.sortDate),
  }));
  let gi = 0;

  return (
    <section id="projects" className="relative z-10 max-w-5xl mx-auto px-8 py-24">

      <div className="text-center mb-16">
        <p style={{
          fontFamily: "var(--font-inter)", fontSize: "0.72rem", color: T,
          opacity: 0.35, letterSpacing: "0.18em", textTransform: "uppercase",
          marginBottom: "0.75rem",
        }}>
          work
        </p>
        <h2 style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(2.5rem,5vw,4rem)",
          fontWeight: 300, color: T, lineHeight: 1,
        }}>
          things I've made
        </h2>
        <p style={{
          fontFamily: "var(--font-caveat), cursive",
          fontSize: "1.1rem", color: T, opacity: 0.45, marginTop: "0.5rem",
        }}>
          tap a slug to learn more
        </p>
      </div>

      <div className="flex flex-col gap-20">
        {grouped.map(({ cat, items }) => (
          <div key={cat} id={cat}>
            <p style={{
              fontFamily: "var(--font-caveat), cursive", fontSize: "0.95rem",
              color: T, opacity: 0.38, letterSpacing: "0.1em",
              textTransform: "uppercase", marginBottom: "1.5rem",
            }}>
              {categoryLabels[cat]}
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-8 items-end">
              {items.map(p => {
                const tile = (
                  <SlugTile
                    key={p.id}
                    project={p}
                    slugIndex={gi}
                    globalIdx={gi}
                  />
                );
                gi++;
                return tile;
              })}
            </div>

            <div style={{ borderBottom: "1px solid rgba(234,242,255,0.08)", marginTop: "2rem" }} />
          </div>
        ))}
      </div>
    </section>
  );
}
