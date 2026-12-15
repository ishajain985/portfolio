"use client";

import { motion } from "framer-motion";

const T = "#EAF2FF";

export default function HeroBubbles() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "2rem",
      width: "100%",
      maxWidth: 620,
      margin: "0 auto",
      textAlign: "center",
    }}>
      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.2, 0, 0, 1] }}
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(5rem, 13vw, 10rem)",
          fontWeight: 300,
          color: T,
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          margin: 0,
        }}
      >
        Isha Jain
      </motion.h1>

      {/* Bio sentences — plain, warm, handwritten-ish */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0, 0, 1] }}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.9rem",
          maxWidth: 540,
        }}
      >
        <p style={{
          fontFamily: "var(--font-caveat), cursive",
          fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
          color: T,
          opacity: 0.82,
          lineHeight: 1.5,
          margin: 0,
        }}>
          A senior at Stanford from Delhi, India studying computer science,
          mechanical engineering and interdisciplinary arts, starting my
          coterminal master&rsquo;s in mechanical engineering this January.
        </p>

      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.7 }}
      >
        <a href="/about" className="hero-cta" style={{ marginRight: "0.75rem" }}>about me</a>
        <a href="/work" className="hero-cta">work</a>
      </motion.div>
    </div>
  );
}
