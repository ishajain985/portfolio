"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        padding: scrolled ? "12px 32px" : "20px 32px",
        background: scrolled ? "rgba(12, 45, 107, 0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(234,242,255,0.12)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="font-serif text-xl font-light tracking-wide text-ink hover:opacity-70 transition-opacity"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif", color: "#EAF2FF" }}
        >
          Isha Jain
        </Link>
        <div className="flex items-center gap-8">
          {[
            { label: "about",   href: "/about" },
            { label: "work",    href: "/work" },
            { label: "contact", href: "/#contact" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm tracking-widest uppercase transition-opacity hover:opacity-60"
              style={{ color: "#EAF2FF", fontFamily: "var(--font-inter), system-ui, sans-serif", fontWeight: 400, letterSpacing: "0.12em" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
