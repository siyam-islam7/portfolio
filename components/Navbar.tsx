"use client";

import { useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Training", href: "#training" },
  { label: "Full-stack", href: "#fullstack" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // The green line at the bottom fills up as you scroll down the page
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[calc(100%-3rem)] max-w-[69rem] -translate-x-1/2 overflow-hidden rounded-2xl border border-leaf/20 bg-ink/90">
      <nav className="flex items-center justify-between px-6 py-4">
        <a href="#home" className="font-display text-xl font-bold">
          Siyam<span className="text-leaf">.</span>
        </a>

        <ul className="hidden gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-sm text-mist/70 transition-colors hover:text-leaf">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-md border border-leaf/40 px-3 py-1 text-sm lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {menuOpen && (
        <ul className="flex flex-col gap-4 border-t border-leaf/20 px-6 py-4 lg:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)} className="block text-mist/80">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      <motion.div
        style={{ scaleX: progress, transformOrigin: "left" }}
        className="absolute bottom-0 left-0 h-0.5 w-full bg-leaf"
      />
    </header>
  );
}