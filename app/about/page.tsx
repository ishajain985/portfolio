"use client";

import WorldMap from "@/components/WorldMap";
import Nav from "@/components/Nav";
import FloatingPhotos from "@/components/FloatingPhotos";
import { Fragment } from "react";


const T   = "#EAF2FF";
const DIM = "rgba(234,242,255,0.6)";

const BIO_PARAS = [
  "I was born in Singapore and grew up between Jakarta, Seoul, London, Sydney, Singapore, Delhi, and now San Francisco. Moving so often has let me meet so many wonderful people I am lucky to call my friends, and each place has shaped me into who I am today.",
  "Since I was a kid, I have loved science and the feeling of wonder that comes from truly understanding how something works. Beginning to teach in India made me passionate about making that feeling more accessible and made me care deeply about increasing women role models in STEM. I am especially drawn to frugal science, the idea that meaningful tools for learning do not have to be expensive or complicated.",
  "Studying engineering has been extremely empowering because it has given me the tools to build the ideas I used to only imagine. I am a senior studying Computer Science and Mechanical Engineering at Stanford, and in January 2027 I start a coterminal master's in Mechanical Engineering. I am learning both how machines think through AI and how to build physical products that people can hold, use, and learn from. I hope to use these skills in technology for social good.",
  "I am also shaped by theatre and poetry, which have taught me to notice small things, tell better stories, and take imagination seriously. To complement my work in STEM, I am pursuing an interdisciplinary arts minor.",
  "Across my work, I am trying to understand technology from the inside out, then use it with imagination to build tools, stories, and experiences that help people learn and create. If anything resonates with you, please reach out to me!",
];

export default function AboutPage() {
  return (
    <div style={{ minHeight: "100vh", background: "#0C2D6B", color: T, position: "relative", overflow: "hidden" }}>

      {/* floating photo bubbles that drift up and leave the screen */}
      <FloatingPhotos mode="rise" zIndex={1} />

      {/* shared nav: about · work · contact */}
      <Nav />

      <div className="max-w-2xl mx-auto px-6 relative z-10" style={{ paddingTop: "120px", paddingBottom: "80px" }}>

        {/* heading */}
        <h1 style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontSize: "clamp(3.5rem, 9vw, 7rem)",
          fontWeight: 300, color: T,
          lineHeight: 0.9, letterSpacing: "-0.02em",
          marginBottom: "3rem",
        }}>
          Hi! I'm Isha.
        </h1>

        {/* bio paragraphs — world map drops in right after the "places I lived" paragraph */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", marginBottom: "5rem" }}>
          {BIO_PARAS.map((p, i) => (
            <Fragment key={i}>
              <p style={{
                fontFamily: i === 0
                  ? "var(--font-cormorant), Georgia, serif"
                  : "var(--font-inter), system-ui, sans-serif",
                fontSize: i === 0 ? "clamp(1.2rem, 2.5vw, 1.5rem)" : "1rem",
                fontWeight: 300,
                color: T,
                opacity: i === 0 ? 0.95 : 0.72,
                lineHeight: i === 0 ? 1.6 : 1.85,
                margin: 0,
              }}>
                {p}
              </p>

              {i === 0 && (
                <div style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}>
                  <p style={{
                    fontFamily: "var(--font-caveat), cursive",
                    fontSize: "1rem", color: T, opacity: 0.4,
                    letterSpacing: "0.1em", textTransform: "uppercase",
                    marginBottom: "1.2rem",
                  }}>
                    places I've called home
                  </p>
                  <WorldMap />
                </div>
              )}

              {i === 2 && (
                <div style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }}>
                  <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid rgba(234,242,255,0.12)" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/about/engineering-drawings.png" alt="Engineering drawings from one of Isha's builds" style={{ width: "100%", display: "block" }} />
                  </div>
                  <p style={{ fontFamily: "var(--font-caveat), cursive", fontSize: "1rem", color: T, opacity: 0.4, marginTop: "0.8rem" }}>
                    engineering drawings from one of my builds
                  </p>
                </div>
              )}
            </Fragment>
          ))}
        </div>

      </div>
    </div>
  );
}
